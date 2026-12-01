// One-Star Reviews of Planet Earth — entry for make.fun
// Writes the funniest one-line 1-star review of Planet Earth to /output/entry.txt.
// Gate: UTF-8 text, 1–159 characters, single line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. The photos promised paradise; in reality the rent never stops, the wifi drops, and the landlord is a star that will explode in five billion years.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
