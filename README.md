# Newborn Exam Explorer

An interactive head-to-toe newborn physical exam for learning: each exam region lists normal findings, benign variants and abnormal findings, what each finding means (mechanism), the next step, and the conditions it points to. Each condition shows who gets it, the pathophysiology, the best next test, management, its look-alike, and every place on the baby where it shows up.

**Open it:** download or clone the repo and double-click `index.html` for the clickable baby, or `tables.html` for every table on one page (no install, no server).

## How it's built
- `data/*.js`: all content, one row per fact (regions, findings, conditions, sources). Finding → condition links live in one place, each finding's `links` list.
- `tables.html`: reads the tables and draws them; contains no medical content. It also checks that every link resolves.

## Status
Content tables done (21 regions, 170 findings, 130 conditions). Clickable newborn (`index.html`) done. Ballard & growth tab done (gestational-age scorer, size for gestational age, primitive reflex timeline). Embryology tab (80/20 developmental milestones linked to conditions and lit up on the baby) done. Liver, spleen and kidneys are separate exam regions. Condition cards list the conditions that share their signs. 24 openly licensed pictures (Wikimedia Commons, credited on each image and on the Sources tab).

For education only, not for clinical decisions. Sources are listed in `data/regions.js` and on the Sources tab.
