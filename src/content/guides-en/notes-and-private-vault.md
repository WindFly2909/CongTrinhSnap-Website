---
title: "Notes, Zero-Knowledge Vault, Gmail Recovery & CTS2 Security"
description: "Keep shared daily logs, protect Private Notes with Argon2id, use CTS2 encryption, Backup Sign-in Password, 24-char Recovery Code, Login Email Transfer & Owner Handover."
order: 4
category: "Notes"
draft: false
---

CongTrinhSnap cleanly separates **Shared Notes** (synced with everyone on the project) from **Private Notes** (visible only to you, protected by PIN and Zero-Knowledge encryption), alongside app-wide delete protection in **Settings → Security**.

![Security settings screen inside grouped 3x2 Settings showing PIN for deleting and Account deletion](/images/showcase-en/app-security.png)

---

## 1. Shared project notes

1. Open a project → tap **Notes → + Add note**.
2. Enter a title and content (daily site logs, punch lists, crew instructions, material checklists) and keep visibility set to **All members**.
3. Tap **Save** to sync in real time with all project teammates and make entries available in **Construction Diary PDF Reports**.
4. **Smart conflict detection:** If a teammate updates the same note while you are editing, CongTrinhSnap alerts you and lets you **Overwrite**, **Save as a copy**, or **Load the latest version** so nothing is ever lost.

## 2. Private Notes ("Only me")

- While signed in with Google, switch note visibility to **Only me**.
- Ideal for internal unit rates, client negotiation details, cash-flow reminders, or confidential memos that teammates should not see.
- You can move your own notes between *Shared* and *Private* anytime.

## 3. PIN Lock & Zero-Knowledge Sealed Vault (CSNV)

- Open Private Notes security settings to turn on:
  - **PIN Lock (4–6 digits):** Requires your PIN every time you open your private notes area.
  - **End-to-End Sealed Vault (Argon2id + AES-256-GCM):** Derives keys locally with **Argon2id** and encrypts every private note with **AES-256-GCM** before syncing. Nobody — not even server administrators or DoS Studio — can decrypt your vault.
- **Save your Recovery Code:** Immediately back up your **Recovery Code** (export as image/PDF or write it on paper) when sealing your vault. Because of Zero-Knowledge encryption, forgotten passphrases cannot be reset without your Recovery Code.

## 4. Automatic privacy protection, Delete PIN & OS-native credential security

- **Screenshot blocking:** While viewing or editing **Private Notes**, the app automatically blocks screenshots (`FLAG_SECURE`) and hides content from the Recent Apps switcher.
- **Auto-lock timeout:** Switching away from the app beyond your configured timeout automatically re-locks private notes.
- **PIN for deleting:** Go to **Account → Settings → Security → PIN for deleting** to set a 4–6 digit PIN (includes **Forgot PIN** with account re-authentication) required before deleting projects or critical records.
- **CTS2 context-bound stream encryption:** All shared photos, videos, drawings, vector markups, and receipt photos use client-side AES-256-GCM **CTS2** encryption bound to project, item, and key version (100% backward-compatible with `CTS1`).
- **Platform-native credential protection:** Sign-in tokens and security keys are protected by each operating system's native vault (**Android Keystore**, **Windows DPAPI** `CryptProtectData`, and **Apple Keychain**).

## 5. Gmail-Loss Protection: Backup Password, 24-Char Recovery Code & Email Change

Stay protected against losing access to your Gmail account by setting up three recovery layers under **Account → Settings → Security**:

1. **Backup sign-in password:** Attach a backup email+password sign-in directly to your same account (UID). If your Gmail is ever locked or lost, you can sign in with your backup password and use **Offline Emergency Rescue** to export full `.zip` backups.
2. **24-character Account Recovery Code:** Generate and safely store a 24-character recovery code in case you lose both Gmail access and your backup password. Stored only as a salted one-way hash (`scrypt`) with 5-attempt lockout protection, it **automatically rotates to a fresh code after each use**.
3. **Change login email:** Once a backup password is set, migrate your account to a **new Gmail address** (verified via Google ID Token) while **preserving 100% of your projects, memberships, WorkGroups, and Pro/Team entitlements**.

## 6. Project Owner Handover & Safe Account Deletion

- **Transfer project ownership (Owner Handover):** When handing off a project — or before deleting your account — open **Members → `⋮` on the receiving teammate → Transfer ownership**. Ownership, cloud files, and storage quota move atomically (with automatic multi-batch resume and a **Continue handover** button for projects with thousands of files).
- **Delete account:** Under **Settings → Security → Delete account**, remove your account, owned projects, server-only recovery/entitlement/quota records, and queue permanent cleanup of your owned Cloudflare R2 blobs.
