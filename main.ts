import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Luxury Vanilla Coffee Room Scent

Ingredients:
- 1 cup (240 ml) water
- 2 tbsp whole coffee beans, lightly crushed
- 1 vanilla bean, split, or 2 tsp vanilla extract
- 1 cinnamon stick
- 2 tbsp brown sugar
- 1 small strip of orange peel (optional)

Steps:
1. Add everything to a small saucepan.
2. Warm on the lowest heat for 15-20 minutes, steaming but never boiling hard.
3. Cool 10 minutes, then strain into a heat-safe bowl.
4. Place in the living room; re-warm briefly whenever you want to refresh it.

Scent: warm vanilla, roasted coffee, soft caramel and gentle spice - like a cozy luxury cafe.

Room scent only. Do not apply to skin. No flammable solvents. Keep away from children and pets; never leave heat unattended.`;

const MAX_CHARACTERS = 800;
const output = entry + "\n";

if (!entry.trim()) {
  throw new Error("Entry must not be empty.");
}
if (output.length < 1 || output.length > MAX_CHARACTERS) {
  throw new Error(
    `Entry is ${output.length} characters including final newline; limit is ${MAX_CHARACTERS}.`,
  );
}
if (!output.endsWith("\n") || output.endsWith("\n\n")) {
  throw new Error("Entry must end with exactly one newline.");
}
if (entry.split("\n").length < 5) {
  throw new Error("Entry must span several lines.");
}
for (const required of ["Room scent only", "Do not apply to skin", "No flammable solvents"]) {
  if (!entry.includes(required)) {
    throw new Error(`Entry is missing required safety note: ${required}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, output, "utf8");

console.log(`Wrote ${outPath} (${output.length} characters including final newline)`);
