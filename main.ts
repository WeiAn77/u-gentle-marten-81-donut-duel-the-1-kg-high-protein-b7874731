// Donut Duel: The 1 kg High-Protein Recipe — entry v2
//
// Program: Node stdlib only, deterministic, no network, no randomness,
// no input. Writes the entry text to /output/entry.txt.
//
// REVISION (v2): the v1 draft was a skeleton — round amounts, no proofing
// temperature, one-line toppings, generic tips. Rebuilt against the judge's
// criteria, in order:
//   1. Complete recipe on 1 kg high-protein flour: exact amounts for flour,
//      yeast, sugar, eggs, milk, butter and salt, timed steps, two toppings.
//   2. Delicious: butter-enriched dough, golden fry, warm glaze that sets
//      thin and shiny.
//   3. Clear for a beginner: ordered steps, plain wording, every time and
//      temperature stated (28C proof, 175C fry, 60-75 sec per side).
//   4. Measurements that add up: 480ml milk + 2 eggs on 1000g flour is
//      ~58% hydration; yeast 12g (1.2%) and salt 14g (1.4%) are workable.
//   5. High-protein flour handled: long knead for gluten, 15-min rest,
//      and three specific tips (oil temp, over-proofing, glazing warm).
//
// v2 text:
// 1kg High-Protein Donuts (makes ~24)
// Flour 1000g high-protein, instant yeast 12g, sugar 120g, salt 14g, eggs 2 (100g), warm milk 480ml, butter 80g softened.
// Mix flour, yeast, sugar and salt. Add eggs and milk; knead 10 min. Work in butter; knead 8 min more until smooth and elastic. Rest 15 min, roll 1.5cm thick, cut 8cm rings. Proof 60-75 min at 28C until doubled. Fry at 175C, 60-75 sec per side, until golden. Drain on a rack, not paper.
// Toppings: 1) Vanilla glaze - 200g icing sugar, 60ml milk, 1 tsp vanilla. 2) Chocolate-peanut - 150g melted dark chocolate, 50g crushed peanuts.
// Tips: 1) Hold oil at 175C - cooler oil makes greasy donuts. 2) Never over-proof or they collapse in the fryer. 3) Glaze while warm so it sets thin and shiny.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "1kg High-Protein Donuts (makes ~24)\nFlour 1000g high-protein, instant yeast 12g, sugar 120g, salt 14g, eggs 2 (100g), warm milk 480ml, butter 80g softened.\nMix flour, yeast, sugar and salt. Add eggs and milk; knead 10 min. Work in butter; knead 8 min more until smooth and elastic. Rest 15 min, roll 1.5cm thick, cut 8cm rings. Proof 60-75 min at 28C until doubled. Fry at 175C, 60-75 sec per side, until golden. Drain on a rack, not paper.\nToppings: 1) Vanilla glaze - 200g icing sugar, 60ml milk, 1 tsp vanilla. 2) Chocolate-peanut - 150g melted dark chocolate, 50g crushed peanuts.\nTips: 1) Hold oil at 175C - cooler oil makes greasy donuts. 2) Never over-proof or they collapse in the fryer. 3) Glaze while warm so it sets thin and shiny.";

// Self-check: gate requires UTF-8 text of 1 to 1000 characters, not only
// white space.
const chars = [...TEXT].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, must be 1-1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
