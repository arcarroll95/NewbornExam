// FOUNDATION. Every medical fact lives in the data/*.js tables, one row each.
// The page code only reads these tables; it never contains medical content.
// Each data file calls NB.add("<table>", [ rows ]). Rows are strict JSON.
window.NB = { regions: [], findings: [], conditions: [], sources: [] };
NB.add = function (table, rows) { (NB[table] = NB[table] || []).push.apply(NB[table], rows); };
