// The 3-Ingredient Home Recipe That Tastes Expensive
// Slug: u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
// Entry: 154 characters, one line (gate: UTF-8, 1-160 chars; 3 ingredients — mushrooms, butter, garlic — plus the dry-sear trick).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sear 300g halved mushrooms in a dry uncrowded pan 4 min untouched; baste 30 sec in 30g butter with 2 sliced garlic cloves: glossy, meaty, steakhouse-rich.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
