// One-Star Reviews of Planet Earth — a one-line 1-star review of the planet,
// under 160 characters, written to /output/entry.txt.
import { mkdir, writeFile } from "node:fs/promises";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";
const MAX_CHARS = 159;

type Rule = { name: string; test: (text: string) => void };

const RULES: Rule[] = [
  {
    name: "non-empty",
    test: (text) => {
      if (text.trim().length === 0) throw new Error("entry is blank");
    },
  },
  {
    name: "single-line",
    test: (text) => {
      if (text.includes("\n")) throw new Error("entry must be one line");
    },
  },
  {
    name: "review-voice",
    test: (text) => {
      // Criterion 1: it must read as a review of the planet, not a stray joke.
      if (!text.startsWith("One star")) {
        throw new Error("entry must open as a 1-star review");
      }
    },
  },
  {
    name: "length",
    test: (text) => {
      const n = [...text].length;
      if (n < 1 || n > MAX_CHARS) {
        throw new Error(`entry is ${n} chars, must be 1-${MAX_CHARS}`);
      }
    },
  },
];

const LINE =
  "One star. Earth is 4.5 billion years old and customer support still hasn't replied to my ticket about the tilt.";

for (const rule of RULES) rule.test(LINE);
await mkdir(OUT_DIR, { recursive: true });
await writeFile(OUT_FILE, LINE, { encoding: "utf8" });
console.log(`wrote ${[...LINE].length} chars to ${OUT_FILE}`);
