import { writeFileSync, mkdirSync } from "node:fs";

// DRAFT 2 (revised) — tighter: the loyalty punch lands earlier, same named
// neighbour, same "keeps coming back" closer (sunny rug + dropped toast).
const line =
  "4 stars. My human waves at Mr. Chen next door every morning; six years, zero waves back, and somehow I'm the loyal one. I stay for the sunny rug and the dropped toast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
