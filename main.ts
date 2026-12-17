import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three-step rescue: stop the scorch, save the pale top, pull the smoke out.
const entry =
  "1. Off heat onto a cold, wet towel 1 minute; crack the lid 30 seconds to vent, never stir. 2. Spoon the pale top into a warm, dry bowl, sacrificing the bottom 2 cm untouched. 3. Bread slice on top, covered 5 minutes to drink the smoke; discard, fluff once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
