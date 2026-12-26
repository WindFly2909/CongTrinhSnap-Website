---
title: "Team-Pro (5 / 15 / 50 Seats) & High-Speed Cloud Storage"
description: "Overview of ready-to-use Team-Pro plans (50–500 GB High-Speed Cloud, shared company branding, no server setup required) plus archive reference for legacy BYO Firebase Teams."
order: 9
category: "Team-Pro"
draft: false
---

## Ready-to-use Team-Pro — No Manual Server Setup Required

**Team-Pro (5 / 15 / 50 seats)** works **right out of the box** on CongTrinhSnap's managed infrastructure with zero Firebase console configuration required:

- **Included High-Speed Cloud Storage (CTS2 encrypted):**
  - **Team-Pro 5 seats:** **50 GB** High-Speed Cloud storage.
  - **Team-Pro 15 seats:** **150 GB** High-Speed Cloud storage.
  - **Team-Pro 50 seats:** **500 GB** High-Speed Cloud storage.
  - Stackable anytime with standalone **Storage Add-ons (+50 / +200 / +500 GB)**.
- **Team-wide capabilities:** Every member inside the Team Owner's projects automatically receives ad-free Pro reporting with **shared company branding (logo, 9 fields, signature & stamp)**, **Accountant** warehouse role, **bulk multi-project role assignment**, and **Project Owner Handover**.
- **30-Day Read-Only Grace:** If Team-Pro expires, all cloud files stay safely readable and exportable (PDF / `.zip`) for **30 days** while you renew or back up.

---

## Appendix (Legacy / Advanced): Self-Hosted BYO Firebase Setup

> **Note:** New self-hosted BYO Firebase setup entries are hidden by default to simplify onboarding. Existing Teams created on their own Firebase projects remain fully supported; the 9-step reference below is preserved for maintaining legacy self-hosted Teams.

**What legacy self-hosted admins need:**
- A Gmail account (the same Gmail used for Team-Pro / Pro).
- A computer with a web browser plus the **CongTrinhSnap** app on your phone.

---

## Step 1. Choose photo storage in the app

In the app, go to **Account → My Teams → Create Team** (or **Pro Settings → Own Firebase server**).

Select **Drive Vault**: photos are stored on the photographer's Google Drive and copied to the Team owner's vault. Even if a member deletes a photo on their own Drive, the owner's copy remains safe. Completely free on Google Cloud's free tier.

![Step 1: Choose Drive Vault storage in the CongTrinhSnap app](/images/guides/team-setup/app-step1-storage.png)

---

## Step 2. Accept Google Cloud Terms

Open [Google Cloud Console](https://console.cloud.google.com/) with your Gmail account and accept the Terms of Service if prompted. If you have used Google Cloud before, you can skip this step.

![Step 2: Open Google Cloud Console and accept terms](/images/guides/team-setup/step2-google-cloud.png)

---

## Step 3. Create a Firebase project for your Team

1. Open [Firebase Console](https://console.firebase.google.com/) and click **Create a new Firebase project** (*Get started by setting up a Firebase project*).

![Step 3a: Firebase Console welcome screen](/images/guides/team-setup/step3-firebase-home.png)

2. Enter any project name (for example your company or team name), accept the Firebase terms, and click **Continue**.

![Step 3b: Enter a project name in Firebase Console](/images/guides/team-setup/step3-project-name.png)

3. **Turn OFF Gemini and Google Analytics** (not needed), then click **Create project** and wait a few seconds for provisioning to finish.

![Step 3c: Disable Google Analytics and click Create project](/images/guides/team-setup/step3-disable-analytics.png)

---

## Step 4. Add an Android app

In your new project, click the **Android** icon (or go to **Project Settings → Your apps → Add app → Android**).

1. In the CongTrinhSnap app at Step 4, tap **Copy package name** (`com.constructionhub.app`).
2. Paste it into **Android package name** on Firebase. **Leave SHA-1 blank** and click **Register app**.

> If Firebase shows a duplicate OAuth client warning, you can safely ignore it.

![Step 4a: Copy package name in the CongTrinhSnap app](/images/guides/team-setup/app-step4-copy-pkg.png)

![Step 4b: Paste the Android package name and click Register app](/images/guides/team-setup/step4-add-android.png)

---

## Step 5. Enable Firestore Database

In the left sidebar, open **Build → Firestore Database → Create database**.

1. Choose **Standard edition** (if prompted) and select location **`asia-southeast1` (Singapore)** (or the region closest to your team).
2. On the Configure step, choose **Start in production mode** and click **Next / Create**.

![Step 5: Create Firestore Database in production mode](/images/guides/team-setup/step5-firestore-create.png)

---

## Step 6. Enable Google Sign-In

In the left sidebar, open **Build → Authentication → Get started → Sign-in method → Google**.

1. Toggle **Enable** ON.
2. Under **Support email for project**, select your Gmail address.

![Step 6: Enable Google Sign-In and choose your support email](/images/guides/team-setup/step6-auth-google.png)

---

## Step 7. Allow sign-in from the CongTrinhSnap app

Still inside the **Google** sign-in provider configuration:

1. In the CongTrinhSnap app at Step 7, tap **Copy client ID**.
2. In Firebase Console, expand **Safelist client IDs from external projects**, paste the copied client ID, click **Add**, and then click **Save**.

> Without this step, team members cannot sign into the Team server.

![Step 7a: Copy the client ID in the CongTrinhSnap app](/images/guides/team-setup/app-step7-copy-client.png)

![Step 7b: Expand Safelist client IDs from external projects and add the client ID](/images/guides/team-setup/step7-safelist.png)

---

## Step 8. Paste Security Rules (Firestore Rules)

1. In the CongTrinhSnap app at Step 8, tap **Copy rules**.
2. In Firebase Console, open **Build → Firestore Database → Rules** tab.
3. Delete the default rules in the editor, paste the copied rules, and click **Publish**.

![Step 8: Paste security rules in the Firestore Rules tab](/images/guides/team-setup/step8-firestore-rules.png)

---

## Step 9. Download and pick `google-services.json`

1. In Firebase Console, go to **Project Settings → Your apps → Android app** (or Step 2 of the Add Android flow) and click **Download google-services.json**.

![Step 9a: Click Download google-services.json in Firebase Console](/images/guides/team-setup/step9-download-json.png)

2. Return to the CongTrinhSnap app at Step 9, pick the downloaded `google-services.json` file, and tap **Verify**. The app will check every step automatically and finish creating your Team.

![Step 9b: Pick google-services.json and tap Verify in the app](/images/guides/team-setup/app-step9-pick-file.png)

---

## Frequently Asked Questions

- **Where is my data stored?** Projects, notes, and member lists live in your own Google Cloud project. Photos and drawings are stored on Google Drive and copied to the Team owner's vault (encrypted on-device before upload).
- **Does it cost money?** Usually no: Google's free Spark tier provides 50,000 reads/day, enough for teams of up to 50 people.
- **What happens if Team-Pro expires?** Your Team keeps working normally for 30 days, then becomes **read-only** (you can still view and export PDFs and `.zip` backups). No data is ever deleted.
- **A member cannot join the Team?** Check that you invited their exact Gmail address, that Step 7 Safelist client ID was added and saved, and that they accepted the invitation in the app.
