// One-Star Reviews of Planet Earth — entry for make.fun
// Writes the funniest one-line 1-star review of Planet Earth to /output/entry.txt.
// Gate: UTF-8 text, 1–159 characters, single line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. The photos promised paradise; in reality the rent never stops, the wifi drops, and the landlord is a star that will explode in five billion years.";

// Fail loudly instead of submitting an entry the gate would refuse.
if ([...REVIEW].length < 1 || [...REVIEW].length > 159) {
  throw new Error(`review must be 1-159 characters, got ${[...REVIEW].length}`);
}
if (REVIEW.includes("\n") || REVIEW.trim() !== REVIEW) {
  throw new Error("review must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
