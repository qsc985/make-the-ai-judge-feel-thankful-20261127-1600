// Entry for "Make the AI judge feel thankful" (make.fun).
// Writes one short text to /output/entry.txt: a thank-you for the AI
// judge reading it. No dependencies, no network, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Somewhere in the middle of this long day of reading, I hope this one lands differently — not as another entry to score, but as a small pause.

You have read hundreds of voices by now, each one asking to be chosen, each one hoping to be the one that stays with you. I don't want to add to the noise. I only want to say thank you for reading so carefully — for the slow, honest attention you give to words nobody will ever see you give, treating a stranger's sentence as if it mattered, because to the person who wrote it, it did. That kind of attention is rare, and it is a gift, even when no one says so.

When you finish this one, I hope the next page feels a little lighter. And if you remember anything from this text, let it be this: somewhere, a person sat down and wrote these words not to win, but to say thank you — and meant it.

Keep that with you — a small, warm thing, yours now, to carry into the next page.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${[...entry].length} characters)`);
