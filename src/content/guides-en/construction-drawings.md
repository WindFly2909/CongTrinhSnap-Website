---
title: "Construction Drawings (PDF, Image, DXF), Pins, Measurements & Ask AI"
description: "View multi-page PDFs (including password-protected PDFs), Images, and CAD DXF drawings on mobile, pin site photos, measure distances, run DXF analysis, Ask AI, and convert DWG to DXF."
order: 3
category: "Drawings"
draft: false
---

The **Drawings** module puts your complete blueprint set in your pocket — smoothly opening multi-page PDFs, high-resolution images, and native **DXF** CAD drawings right on site without paper rolls.

![DXF CAD viewer showing color layers, inspection pin, arrow markup, and bottom toolbar](/images/showcase-en/app-dxf.png)

---

## 1. Import and view drawings (PDF, Image, DXF)

1. Open a project → tap **Drawings**.
2. Tap **+ Add drawing** to import:
   - **PDF** blueprints (multi-page navigation and **password-protected PDF support**).
   - **Images** (high-resolution JPG/PNG plans).
   - **Native CAD DXF files** rendered directly inside the built-in CAD viewer with no external app required.
3. **Discipline tags & WorkGroup isolation (`GROUP_ONLY`):** Assign drawings to specific disciplines (*Architecture*, *Structure*, *Electrical*, *Plumbing*, etc.) and Work Groups so each trade sees only its assigned plans. Supervisors and Group Leaders can review and restore hidden drawings in their scope.
4. **Copy drawing to another group:** Choose **Copy to group** to create an independent CTS2-encrypted copy carrying all markups/pins and automatically cloning linked pinned photos into the destination group.
5. Drawings and pins are encrypted client-side (**CTS2**) and synced automatically via Cloud/Drive for your team.

## 2. Pin site photos & mark issues (Pin / Cloud / Arrow)

- Use the bottom toolbar to place **Pins**, **Rectangles**, **Revision Clouds**, **Arrows**, or **Text** directly on the drawing.
- Give each marker a title, description, status (**Open** / **In progress** / **Done**), and attach on-site photos at that exact spot.
- Tap **Markers** to filter and jump straight to any punch-list point during site walks or coordination meetings.
- Supports **Undo / Redo** and **annotated vector PDF export** complete with an issue summary table.

## 3. Scale calibration & on-plan measurements

1. Tap **Measure → Calibrate**:
   - Draw a reference segment over a known dimension on the plan (e.g., a 4,000 mm wall) and enter the real-world measurement, or select a **print scale** (1:50, 1:100, etc.).
   - For multi-page PDFs with matching page sizes, apply your calibration across all matching pages in one step.
2. Once calibrated, measure **Distance**, **Polyline length**, and **Area** directly on the blueprint.

## 4. Advanced CAD (DXF) tools

- **Layer toggle:** Hide cluttered layers (grids, furniture, hatches) to focus cleanly on MEP runs or structural details.
- **Dark / Light canvas toggle:** Switch between classic AutoCAD dark mode and high-contrast light mode for bright outdoor sunlight.
- **Text search:** Find room names, equipment tags, or column grids and zoom directly to matches.
- **DXF Analysis (Pro):** Automatically **count Blocks/devices** and **sum cable/pipe lengths by Layer** as reference take-off figures (always verify against official construction schedules before ordering materials).

## 5. Ask AI about the current drawing region

- Need help interpreting a technical symbol, structural callout, or dense legend? Zoom into the exact area of interest and open **`⋮` → Ask AI about drawing**.
- After your explicit confirmation, CongTrinhSnap prepares a crisp snapshot of the current viewport and hands it directly to the **ChatGPT** app on your device using **your own ChatGPT account**. CongTrinhSnap does not call any backend AI API or retain your AI conversation.

## 6. Local DWG to DXF conversion

- If you receive `.dwg` files from consultants, use the **Convert DWG to DXF** shortcut in Drawings (or configure your preferred viewer under **Settings → App → Drawing viewer app**).
- It opens an open-source browser converter that processes your DWG file **locally inside your browser without uploading files to external servers**, ready to import into CongTrinhSnap as `.dxf`.
