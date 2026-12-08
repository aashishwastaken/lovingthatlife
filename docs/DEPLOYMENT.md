# Deploying `lovingthatlife.com` on Firebase Hosting + Firebase Analytics

This website is 100% static (`dist/`) with no running server, hosted on **Firebase Hosting** (`lovingthatlife` project, site `lovingthatlife` → `https://lovingthatlife.web.app`) with **Firebase Analytics**.

## 1. Billing Plan Note (Spark vs Blaze)

- Firebase Hosting (10 GB storage, 360 MB/day transfer) and Firebase Analytics are **free** (`$0`) on the Spark tier and remain within the free quota even if GCP billing is linked on the `lovingthatlife` project for future backend services.
- If you want this static site strictly isolated on a no-card Spark plan, unlink billing on a dedicated project; if you keep `lovingthatlife` as your shared project for future backend apps, set a `$0`/`$1` GCP budget alert and keep this site static-only (no server).

## 2. Enable Google Analytics (if not yet linked)

1. Open [Firebase Console → lovingthatlife → Analytics](https://console.firebase.google.com/project/lovingthatlife/analytics).
2. Link a Google Analytics (GA4) account/property for `lovingthatlife` if prompted.
3. Copy the resulting `measurementId` (`G-XXXXXXXXXX`) into `VITE_FIREBASE_MEASUREMENT_ID` (or `src/lib/firebase.ts`).

## 3. Connect your custom domain (`lovingthatlife.com`)

1. In [Firebase Console → Hosting](https://console.firebase.google.com/project/lovingthatlife/hosting) → **Add custom domain**.
2. Enter `lovingthatlife.com` (and optionally redirect `www.lovingthatlife.com` → `lovingthatlife.com`).
3. Add the TXT verification record and A records shown by Firebase in your domain registrar's DNS settings.
4. Firebase automatically provisions and renews free SSL certificates once DNS propagates.

## 4. GitHub Actions CI/CD

Keyless Workload Identity Federation is configured via:

```bash
./scripts/setup-github-deploy.sh lovingthatlife aashishwastaken/lovingthatlife
```

Repository variables:
- `FIREBASE_PROJECT_ID` (`lovingthatlife`)
- `GCP_WIF_PROVIDER`
- `GCP_DEPLOY_SA` (`github-hosting-deployer@lovingthatlife.iam.gserviceaccount.com`)

| Workflow | Trigger | What it runs |
|---|---|---|
| `.github/workflows/ci.yml` | PRs & non-`main` pushes | `npm ci`, `lint`, `typecheck`, `test`, `build` |
| `.github/workflows/deploy.yml` | Push to `main` (excluding docs) or manual | Runs `ci.yml`, builds `dist/`, deploys to Firebase Hosting `live` channel |
| `.github/workflows/preview.yml` | Pull requests | Deploys an expiring 7-day Firebase Hosting preview URL |
