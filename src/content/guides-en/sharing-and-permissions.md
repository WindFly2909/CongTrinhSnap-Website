---
title: "Project Sharing, Work Groups, Permissions & QC Inspections"
description: "Invite engineers, supervisors, and clients via Gmail or QR code, assign Owner/Member/Viewer roles, run QC photo approvals, and save storage by downloading only your group's photos."
order: 8
category: "Collaboration"
draft: false
---

Keep field teams and office managers aligned in real time: photos taken on site sync to project owners and clients in seconds while every role stays cleanly scoped.

![Team tab showing project collaborators and Invite button on CongTrinhSnap](/images/showcase-en/app-groups.png)

---

## 1. Invite members via Gmail or QR Code

1. Open the **Team** tab on the bottom bar (or open a project → **Members / Share**).
2. Tap **+ Invite** to onboard teammates:
   - **By Gmail:** Enter the teammate's Gmail address and pick their role.
   - **Scan account QR:** Have your teammate open **Account → Account QR Code** and scan it to invite in seconds without typing.
   - **Batch QR Invite:** Generate a reusable QR invite for onboarding multiple crew members into a project or specific Work Group.
3. Invited teammates open the **Inbox (Invitations)** icon in the top-right corner of the Home screen to **Accept** or **Decline**. Owners can **Resend** or **Cancel** pending invitations anytime.

## 2. Core project roles & specialized permissions

| Role | Key permissions |
|---|---|
| **Owner** | Full control: add/edit/delete all items, manage members, configure Finance & Materials Inventory, restore from Trash, and delete projects. |
| **Member** | Capture/import photos, add drawings, write notes, and edit/hide their own items. Owners can also grant **Accountant**, **Storekeeper**, **Team Leader**, **Supervisor**, or **Can-share** rights. |
| **Viewer** | Ideal for clients and stakeholders: view photos, drawings, shared notes, and export reports; **cannot add/delete items**, edit annotations, or access internal Project Finance. |

## 3. Work Groups & QC Photo Inspection

- Divide each project into discipline **Work Groups** (*Structural*, *Architecture*, *Electrical MEP*, *Plumbing*, *Finishing*, etc.) with dedicated **Team Leaders** and **Supervisors**.
- **Built-in QC approval workflow:**
  - Supervisors mark site photos **Pass**, **Fail**, or **Retake**.
  - Team Leaders propose inspection statuses and submit retaken proof photos for one-tap approval.
  - Every QC status and before/after retake pair flows straight into **Report Center → Quality Control**.

## 4. Storage optimization: Download only my group & Purge other groups' cache

- On large sites with thousands of photos across multiple crews, enable **Download only my group's photos** inside Work Group settings so your device only fetches media relevant to your crew.
- Need to free up phone storage? Use **Clear other groups' cache** — the app safely purges local cached photos/videos from unrelated groups in the background **without touching original cloud files**.

## 5. AES-256 Encryption & automatic key rotation on member removal

- Photos, videos, and drawings in shared projects are **encrypted with AES-256-GCM on-device** before uploading to the uploader's own Google Drive; metadata syncs in real time via Firestore and queues offline automatically until signal returns.
- Whenever a member is **removed** from a project, the project's encryption key is **automatically rotated** so former members cannot decrypt newly added files.
