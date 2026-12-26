---
title: "Project Finance (Budget, Profit/Loss, Sub-projects & Extras)"
description: "Track Main Project budget and P&L separately from Sub-projects & Extras, deduct Team Material Vouchers from main stock, and assign Accountant roles."
order: 5
category: "Finance"
draft: false
---

The **Finance** module (for **Pro / Team-Pro**) tracks real-world construction accounting cleanly: **Main Project P&L is kept completely separate from Sub-projects and Extra Costs**.

![Finance Overview screen with Main Project P&L breakdown](/images/showcase-en/app-finance.png)

---

## 1. Clear construction P&L model

- **Main Project Profit** = `Total Budget` − `Total Main Project Cost`
- **Total Main Project Cost** includes:
  1. **Net Main Materials** = Total purchased main-stock materials − **Team Material Vouchers** issued to Sub-projects & Extra Costs.
  2. **Main Project Labor** = Recorded main-project labor cost (automatically offset against **Team Advances** so you always know the exact balance still owed to your crew).
- **Outside Budget** (tracked separately so it never distorts your main contract margin):
  - **Sub-projects** (separate material + labor per sub-project).
  - **Extra Costs** (extra materials & extra labor by lump-sum or daily crew rate).

## 2. Managing all 4 Finance tabs

1. **Main Project tab:**
   - Tap the **Edit** icon on the top banner to set **Total Budget** and **Start date**.
   - Open **Material Cost Details**, **Main Project Labor**, or **Team Advance History** to record and review items.
2. **Sub-projects tab:**
   - Add individual sub-projects (e.g., *Boundary Fence*, *Storage & Restroom*) with separate material & labor costs, status (*In progress*, *Completed*, etc.), and progress %.
   - Toggle **Team Material Voucher (deduct from main stock)** when materials for a sub-project are drawn from the main project's purchased stock.
3. **Extra Costs tab:**
   - Tap **+ Add extra** → choose **Materials** (multi-line material list with optional **Team Material Voucher** stock deduction) or **Labor** (**Lump-sum** or **Daily rate**: Workers × Days × Rate).
   - **Cross-device encrypted receipt photos:** Receipt photos attached to extra costs or material expenses are encrypted with **CTS2** and synced automatically across devices between the Owner and authorized Accountants (strictly hidden from unauthorized members).

![Add Extra Expense screen with Team Material Voucher toggle](/images/guides/features/finance-add-extra.png)

4. **Notes tab:**
   - Record payment milestones and client billing notes, synced two-way to the cloud.
5. **Full `.zip` offline backup:** Exporting a project `.zip` now includes Finance JSON data and local receipt attachments for offline archiving and device migration.

## 3. Two-tier permissions & 2-way cloud sync

- **Account level (Pro Settings → Finance):** Enable/disable globally and set the default for new projects.
- **Project level (Owner only):** Tap `⋮` → **Finance Settings** (or configure directly in the **Unified Member Role Config** screen) to assign named **Accountant / Manager** or **Viewer** permissions. Project-level **Viewers** are strictly blocked from viewing Finance data.
- Every section syncs independently via Firestore so Owner and Accountant edits on different tabs never overwrite each other.

![Finance Roles screen for assigning Accountant and Viewer access](/images/guides/features/finance-roles.png)
