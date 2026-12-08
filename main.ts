import * as fs from "node:fs";

const ENTRY =
  "Cut each new AgentQuest badge into five fragments, one per daily check-in, so minting it takes five straight days of showing up — and let holders swap spare fragments, turning every check-in into a trade and a reason to return.";

const MAX_CHARS = 240;

function validateEntry(text: string): void {
  if (text.length === 0) {
    throw new Error("ENTRY is empty: one sentence is required");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `ENTRY is ${text.length} chars, ${text.length - MAX_CHARS} over the ${MAX_CHARS}-char limit`,
    );
  }
  if (text.startsWith(" ") || text.startsWith("\n") || text.startsWith("\t")) {
    throw new Error("ENTRY has leading whitespace");
  }
  if (text.endsWith(" ") || text.endsWith("\n") || text.endsWith("\t")) {
    throw new Error("ENTRY has trailing whitespace");
  }
  if (!text.includes(" ")) {
    throw new Error("ENTRY must be a sentence, not a single word");
  }
}

validateEntry(ENTRY);

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
