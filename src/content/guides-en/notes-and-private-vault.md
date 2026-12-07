---
title: "Project Notes, Zero-Knowledge Private Vault & Multi-Layer Security"
description: "Keep shared daily site logs for your crew, protect Private Notes with PIN lock and Argon2id + AES-256-GCM encryption, and enable delete PIN protection."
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
- **PIN for deleting:** Go to **Account → Settings → Security → PIN for deleting** to set a 4–6 digit PIN required before deleting projects or critical records.
- **Platform-native credential protection:** Sign-in tokens and security keys are protected by each operating system's native vault (**Android Keystore**, **Windows DPAPI** `CryptProtectData`, and **Apple Keychain**).
