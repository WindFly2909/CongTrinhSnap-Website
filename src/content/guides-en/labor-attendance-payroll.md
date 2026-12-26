---
title: "Labor, Attendance, Cash Advances & Payroll"
description: "Manage site workers by WorkGroup or Owner project ledger, log daily attendance offline, track cash advances with payroll deductions, and export PDF / CSV / Google Sheets."
order: 6
category: "Labor"
draft: false
---

The **Labor & Attendance** module lets crew leaders, site engineers, and contractors manage field workers (who do not need app accounts), record daily attendance offline, track cash advances, and reconcile net payroll deductions in seconds.

---

## 1. Two ledger modes & strict WorkGroup privacy (1A)

- **WorkGroup ledger:**
  - Strict group-level privacy: only members assigned to a specific WorkGroup can view that group's workers, attendance sheets, and advances.
  - **Group Leaders** can add/edit workers, log daily attendance, and record cash advances.
  - Every member in the group can export PDF, CSV, or sync Google Sheets for their group.
  - If a member's access is revoked, the app automatically wipes that group's local cached labor records.
- **Owner's project-level ledger (`_general`) & Labor PIN Lock:**
  - Designed for the **Project Owner** to track direct project-level labor without setting up WorkGroups.
  - Toggle **Labor PIN Lock (4–6 digits)** right from the toolbar to guard the project ledger or grant read-only access to authorized members who know the PIN.
  - **Strict Viewer lockdown:** Project-level **Viewers** are completely blocked from accessing Labor data.

---

## 2. Worker roster & wage rates

In the **Workers** tab, tap **+ Add worker** to record:
- **Full name**, **Role / trade**, **Phone**, **ID number**, and **Notes**.
- **Daily wage** and **Overtime hourly rate** (optional, used for automatic payroll and deduction calculations).
- **Status** (`ACTIVE` / `INACTIVE`): mark departed workers as inactive rather than deleting them so historical attendance and advance records remain intact.

---

## 3. AM/PM shift attendance, Edit History & offline queue

In the **Attendance** tab:
1. Pick the target date from the date bar at the top.
2. Tap to mark each worker:
   - **Full (`1.0`)** · **Morning (`0.5`)** · **Afternoon (`0.5`)** · **Leave (`0`)** · **Absent (`0`)**
3. Enter **overtime hours (OT)** and an optional **daily note**.
4. **Edit History (`History`):** Tap the history icon in the toolbar to audit who created, edited, or deleted any attendance mark or cash advance (with before/after summaries) for complete payroll transparency.
5. When working offline on site, all attendance marks and cash advances are queued locally and synced automatically to the cloud once connectivity returns.

---

## 4. Cash advances & Payroll deduction tab

In the **Advances & Payroll** tab:
- Log individual **cash advances** with worker, date, amount, and note (soft-delete supported for mistakes).
- For any selected date range, the app automatically computes:
  - **Gross pay** = `(Total work days × Daily wage) + (Total OT hours × OT rate)`
  - **Net payable** = `Gross pay − Total cash advances`
- Export a **Payroll CSV** (UTF-8 BOM) ready to open directly in Excel.

---

## 5. Cross-project overview & double-booking detection

Open **Labor Overview** directly from the **Home dashboard**:
- Review aggregated attendance and labor totals across multiple projects for any week, month, or custom range.
- **Automatic double-booking detection**: highlights workers (matched by ID/phone/name) who are marked working on the same day across different projects or crews.

---

## 6. Export A4 Landscape PDF, Safe CSV & Google Sheets Sync

Tap **Export / Share** from the Labor screen to choose:
1. **A4 Landscape PDF**: complete worker roster plus a daily attendance matrix (and optional payroll/advances summary), ready to print and sign.
2. **CSV (Excel)**: UTF-8 BOM attendance or payroll sheets with automatic formula-injection neutralization (`=`, `+`, `-`, `@`, tab).
3. **Google Sheets Sync (API v4)**: creates or updates a multi-tab spreadsheet (Workers, Monthly Attendance, Advances & Payroll) directly in your Google Drive using only the narrow `drive.file` scope.
   - **Sharing privacy protection:** Whenever you uncheck **Payroll / Phone / ID numbers** while updating an existing spreadsheet, the app clears stale rows/columns, detects older payroll or cross-language tabs still present in the file, and offers a 1-tap **"Create clean copy"** button (creating a clean shareable file without overwriting your primary sync link).
