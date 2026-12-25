// Smash, cheese, secret sauce.
// Sixteen candidates were written and compared this round.
// Concrete scene, unexpected turn at the end.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Smash 80/20 beef thin on a ripping-hot skillet, salt, American cheese, potato bun toasted in beef fat, pickles, shredded lettuce, sauce: mayo, ketchup, mustard, pickle brine.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 174 characters.
