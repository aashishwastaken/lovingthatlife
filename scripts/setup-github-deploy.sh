#!/usr/bin/env bash
# One-time setup: lets GitHub Actions deploy this static site to Firebase Hosting (free Spark plan)
# WITHOUT storing any Google service-account key (Workload Identity Federation).
#
# Usage:
#   ./scripts/setup-github-deploy.sh <firebase-project-id> <github-owner/repo>
# Example:
#   ./scripts/setup-github-deploy.sh lovingthatlife-web aashishwastaken/lovingthatlife
set -euo pipefail

if [ $# -lt 2 ]; then
  echo "Usage: $0 <firebase-project-id> <github-owner/repo>"
  exit 1
fi

P="$1"
REPO="$2"
SA_NAME="github-hosting-deployer"
SA="${SA_NAME}@${P}.iam.gserviceaccount.com"
N="$(gcloud projects describe "$P" --format='value(projectNumber)')"

gcloud iam service-accounts describe "$SA" --project "$P" >/dev/null 2>&1 \
  || gcloud iam service-accounts create "$SA_NAME" \
       --display-name="GitHub Actions Hosting deployer" \
       --project "$P"

for r in roles/firebasehosting.admin roles/serviceusage.serviceUsageConsumer; do
  gcloud projects add-iam-policy-binding "$P" \
    --member "serviceAccount:$SA" \
    --role "$r" \
    --condition=None \
    --quiet >/dev/null
  echo "Granted $r"
done

gcloud iam workload-identity-pools describe github --location=global --project "$P" >/dev/null 2>&1 \
  || gcloud iam workload-identity-pools create github \
       --location=global \
       --display-name="GitHub Actions" \
       --project "$P"

gcloud iam workload-identity-pools providers describe github \
  --location=global --workload-identity-pool=github --project "$P" >/dev/null 2>&1 \
  || gcloud iam workload-identity-pools providers create-oidc github \
       --location=global \
       --workload-identity-pool=github \
       --issuer-uri=https://token.actions.githubusercontent.com \
       --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" \
       --attribute-condition="assertion.repository=='$REPO'" \
       --project "$P"

gcloud iam service-accounts add-iam-policy-binding "$SA" \
  --role roles/iam.workloadIdentityUser \
  --quiet --project "$P" \
  --member "principalSet://iam.googleapis.com/projects/$N/locations/global/workloadIdentityPools/github/attribute.repository/$REPO" >/dev/null

PROVIDER="$(gcloud iam workload-identity-pools providers describe github \
  --location=global --workload-identity-pool=github --project "$P" --format='value(name)')"

gh variable set FIREBASE_PROJECT_ID --repo "$REPO" --body "$P"
gh variable set GCP_WIF_PROVIDER --repo "$REPO" --body "$PROVIDER"
gh variable set GCP_DEPLOY_SA --repo "$REPO" --body "$SA"

echo "Done! GitHub repository variables FIREBASE_PROJECT_ID, GCP_WIF_PROVIDER, and GCP_DEPLOY_SA are set."
echo "Next: push to 'main' to trigger automatic deployment to Firebase Hosting."
