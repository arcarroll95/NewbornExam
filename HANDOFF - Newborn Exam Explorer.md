---
tags: [project, handoff]
updated: 2026-12-07
---
# HANDOFF: Newborn Exam Explorer

For any Claude Code session (laptop or desktop): read this first, then the files below. Built Dec 7, 2026.

## Goal
A standalone web page: a simple drawing of a newborn; click a body region → the findings for that part of the exam (normal / variant / abnormal / emergency) → click a finding → the conditions it points to → click a condition → it lights up every region on the baby where it shows. Rooted in the literature, head-to-toe, plus a Ballard / gestational-age tab.
- **Use:** personal review and a **faculty presentation on Wed Dec 9, 2026**. The talk is a demo of the tool: walk the newborn exam head to toe, explaining abnormal findings, conditions, pathophysiology and the best next step for diagnosis and treatment.
- **Public:** the repo is public (github.com/arcarroll95/NewbornExam). Wanted: a public link (claude.ai artifact share for Wednesday; GitHub Pages later). So **no qbank content, nothing personal**, and no hard dependency on Obsidian or Anki.

## Decisions made
1. **Building analogy:** all medical content lives only in `data/*.js` tables (one row per fact). Page code only reads and draws them. Adding a condition = adding a row.
2. **Data are `.js` files, not `.json`.** Browsers block JSON loading from a double-clicked local file; `.js` works with no server.
3. **Connections live in one place:** each finding's `links` list (`{c: condition id, why}`). A condition's "on the baby" list is computed from those links, not stored twice.
4. **Vault and Anki links are optional:** planned as a private `my-study.js` that stays local only (git-ignored); when missing (public copy), the buttons don't show. Not built yet.
5. **Images:** the New Ballard Score figure (Ballard 1991) and the Lubchenco/Battaglia growth curve are copyrighted. Show the reference copies **only in the local copy** used for presenting (`images/` is git-ignored), with a citation on screen. The public version uses our own simple SVG redraws. Fenton 2013 chart licensing: unchecked.
6. **Art:** our own bare-bones SVG baby with correct newborn proportions. No stock images (watermarked / copyrighted).

## Files (this folder)
| File | What |
|---|---|
| `data/_core.js` | Defines `NB` and `NB.add(table, rows)`. |
| `data/regions.js` | 18 exam regions (`id, n, name, how, normal`) + the `sources` table. |
| `data/findings-1-head.js` | Findings: general, skin, head, face, eyes, ears, nose, mouth, neck. |
| `data/findings-2-body.js` | Findings: chest, heart, abdomen, genitalia, anus, back, hips, limbs, neuro. |
| `data/conditions-1/2/3.js` | 130 conditions (`id, name, cat, who, patho, dx, tx, mimic, src, star?`). |
| `tables.html` | Review page: exam tables by region, conditions by category, sources, filter, built-in link checks. |

Finding fields: `id, region, name, kind (normal/variant/abnormal/emergency), see, why, next, links[]`. Rows are strict JSON (double quotes, no double quotes inside text).

**Status Dec 7:** 18 regions, 158 findings, 130 conditions, 372 links. The page's own checks show every link resolving, every abnormal finding linked, and every condition reached by at least one finding.

## How to open
- Double-click `tables.html` in File Explorer (default browser).
- Claude Code browser pane: `preview_start` name `newborn-exam` (in `.claude/launch.json`; server script `_review/Claude Code/tools/serve.ps1`, port 8766). The pane shows local files as snapshots that skip the data files, so it needs the server.

## Next steps (in order, deadline Wed Dec 9)
1. **App shell** `index.html`: SVG baby with clickable regions → findings panel → condition panel that highlights all linked regions. Reuse the tables page as the "All tables" tab.
2. **Presenter mode:** arrow keys walk regions in exam order (normal → abnormal finding → conditions → mechanism → next step), big font, baby stays visible.
3. **Ballard and growth tab:** new `data/ballard.js` with 6 neuromuscular + 6 physical items, each score −1 to 5 with description + *why*, and a score → weeks table. Add SGA/AGA/LGA, the primitive reflexes timeline (appears / disappears / what persistence means), and slots for reference images in `images/` (local only).
4. **Publish:** GitHub Pages from this repo (or a claude.ai artifact) for Wednesday; local copy as offline backup.
5. **Later:** GitHub Pages, `my-study.js` private layer, CSV download of tables.

## Facts written from memory to double-check (⭐ check)
Pulse-ox screen cutoffs (AAP 2020); renal ultrasound for an isolated single umbilical artery or preauricular tag; dense cataract surgery timing; ROP screening start; DDH ultrasound timing. Everything else is standard Nelson / AAP / CDC content, but none of it was looked up row by row.

## Open questions
- How long is the talk; any required format?
- Which readings from other sessions should feed in (see notes below)?

## Notes from other sessions / readings
<!-- Paste or summarize relevant readings here, with the source, so the next session can use them. -->
