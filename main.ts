import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = "One pack chicken ramen, upgraded. Broth boost: 1 tsp miso, 1 tsp sesame oil, 1 tsp chilli crisp, half a lime, 400 ml water. Protein: 1 chicken thigh, sliced thin, or 100 g firm tofu. Vegetables: 1 spring onion, 1 handful spinach, 4 mushrooms sliced. Egg: 1 soft egg. Toppings: sesame seeds, chilli flakes. Cook: simmer thigh 8 min in the water, lift out and slice. Add noodles and seasoning, cook 3 min on medium. Stir in miso off the heat, add spinach and mushrooms for the last minute. Top with egg, spring onion, sesame. Variations: swap miso for peanut butter and lime for lemon; swap chicken for prawns, cook 2 min. Tips: never boil miso, it kills the flavour; cook noodles 30 seconds less than the pack says; rest the bowl 1 minute so the broth thickens.";

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe must be 1 to 1000 characters, got ${RECIPE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt does not match the recipe byte for byte");
}
