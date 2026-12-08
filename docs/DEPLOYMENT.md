# Deploying `lovingthatlife.com` on Firebase Hosting (Free Spark Plan)

This website is 100% static (`dist/`) with no backend, so it stays completely within Firebase Hosting's **free Spark plan** (no credit card / billing account required).

## 1. Create a Firebase Project (Spark Plan)

1. Go to [Firebase Console](https://console.firebase.google.com/) → **Add project** (e.g., `lovingthatlife-web`).
2. Keep it on the default **Spark (No-cost)** plan.
3. In the left sidebar, open **Hosting** → **Get started**.

## 2. Connect your custom domain (`lovingthatlife.com`)

1. In Firebase Console → **Hosting** → **Add custom domain**.
2. Enter `lovingthatlife.com` (and optionally redirect `www.lovingthatlife.com` → `lovingthatlife.com`).
3. Add the TXT verification record and A records shown by Firebase in your domain registrar's DNS settings.
4. Firebase automatically provisions and renews free SSL certificates once DNS propagates.

## 3. Enable GitHub Actions CI/CD

Push this repository to GitHub (e.g. `aashishwastaken/lovingthatlife`), then choose either authentication method:

### Option A: Keyless Workload Identity Federation (recommended — no stored JSON keys)

Run once from a machine logged into `gcloud` and `gh`:

```bash
./scripts/setup-github-deploy.sh <firebase-project-id> <github-owner/repo>
```

This creates a least-privilege service account (`roles/firebasehosting.admin` + `roles/serviceusage.serviceUsageConsumer`), restricts OIDC trust to your GitHub repo, and sets repository variables:
- `FIREBASE_PROJECT_ID`
- `GCP_WIF_PROVIDER`
- `GCP_DEPLOY_SA`

### Option B: Firebase CLI Service Account Secret (alternative)

1. Run `npx firebase-tools init hosting:github` locally, **or**
2. Create a service account key with `Firebase Hosting Admin` role, add it to GitHub **Repository secrets** as `FIREBASE_SERVICE_ACCOUNT`, and set GitHub **Repository variable** `FIREBASE_PROJECT_ID` to your Firebase project ID.

## 4. Workflows included

| Workflow | Trigger | What it runs |
|---|---|---|
| `.github/workflows/ci.yml` | PRs & non-`main` pushes | `npm ci`, `lint`, `typecheck`, `test`, `build` |
| `.github/workflows/deploy.yml` | Push to `main` (excluding docs) or manual | Runs `ci.yml`, builds `dist/`, deploys to Firebase Hosting `live` channel |
| `.github/workflows/preview.yml` | Pull requests | Deploys an expiring 7-day Firebase Hosting preview URL |

In GitHub → **Settings → Environments**, create an environment named `production` (optionally add required reviewers before deploys go live).
