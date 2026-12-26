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

## 2. Unified Member Roles & Bulk Multi-Project Assignment

Tap any collaborator in the **Members** screen to open the **Unified Member Role & Permissions Config** screen with clear role presets and a live permission summary:

| Role | Key permissions |
|---|---|
| **Owner** | Full control: add/edit/delete all items, manage members, configure Finance & Materials Inventory, restore from Trash, **Transfer ownership**, and delete projects. |
| **Supervisor** | Views all WorkGroups, grades QC (following the Owner's Pro/Team plan), reviews/restores hidden items, and assigns regular members to WorkGroups (cannot self-escalate or modify Owners/peer Supervisors). |
| **Group Leader** | Manages their assigned WorkGroup: logs Labor attendance, proposes QC statuses, and reviews/restores hidden photos, videos, and drawings within their group. |
| **Member** | Captures/imports photos, adds drawings, and writes notes in assigned groups; can also receive **View-Only group access (`wgViewers`)** to view and **Copy** media/drawings to writable groups, plus **Storekeeper / Accountant / Finance Manager** rights. |
| **Client · View-Only (Viewer)** | Strictly views project progress (photos, videos, drawings, shared notes) and exports reports; cannot add/delete or edit annotations, and is **completely blocked from Labor, Inventory, and internal Finance**. |

- **Bulk multi-project role assignment:** Owners can configure a teammate's project role, WorkGroups, Inventory, and Finance permissions across multiple projects in a single screen.
- **Project Owner Handover:** Open **Members → `⋮` on a teammate → Transfer ownership** to hand over full project ownership together with all cloud files and storage quota (automatically resumes across batches for large projects).

## 3. Work Groups & QC Photo Inspection

- Divide each project into discipline **Work Groups** (*Structural*, *Architecture*, *Electrical MEP*, *Plumbing*, *Finishing*, etc.) with dedicated **Team Leaders** and **Supervisors**.
- **Built-in QC approval workflow:**
  - Supervisors mark site photos **Pass**, **Fail**, or **Retake**.
  - Team Leaders propose inspection statuses and submit retaken proof photos for one-tap approval.
  - Every QC status and before/after retake pair flows straight into **Report Center → Quality Control**.

## 4. Storage optimization: Download only my group & Purge other groups' cache

- On large sites with thousands of photos across multiple crews, enable **Download only my group's photos** inside Work Group settings so your device only fetches media relevant to your crew.
- Need to free up phone storage? Use **Clear other groups' cache** — the app safely purges local cached photos/videos from unrelated groups in the background **without touching original cloud files**.

## 5. CTS2 Encryption & automatic key rotation on member removal

- Photos, videos, drawings, vector markups, and finance receipts in shared projects use **CTS2 context-bound AES-256-GCM encryption on-device** before uploading to Google Drive or High-Speed Cloud storage, queuing offline automatically whenever jobsite signal drops.
- Whenever a member is **removed** from a project, their Inventory, Finance, and WorkGroup roles are cleaned up and the project's encryption key is **automatically rotated** so former members cannot decrypt newly added files.
