// The One-Liner Room: Funniest Programmer Joke
// Writes one line of programmer comedy (1-140 chars) to /output/entry.txt.
// Deterministic: the same line every run, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE = "Our standup ran so long the sprint ended during it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
