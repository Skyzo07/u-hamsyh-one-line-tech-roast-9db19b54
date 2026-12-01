// One-Line Tech Roast — entry program.
//
// Writes exactly one tech roast, one line, to /output/entry.txt.
// The gate the grader applies: UTF-8 text, 1 to 160 characters, not only
// whitespace. This program enforces the same gate before writing, so a
// bad line fails loudly here instead of failing the gate on the grader,
// and it reads the file back afterwards to prove what landed on disk
// is byte for byte the line it meant to write. Verified locally 1 Dec 2026:
// `node main.ts` exits 0 and /output/entry.txt holds exactly the line,
// 72 bytes / 72 chars, one line, no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line: winner of a 12-candidate shortlist judged against the brief's
// criteria in order (see candidates.md in the -work folder). The CrowLLM
// panel was unusable — all nine scored calls failed (HTTP 403 / connection
// closed) — so this is the internal winner: the AI that promised to replace
// us, asking us to check its work for free. The replacement that needs free
// human labour is the snap, and "for free" is the clean final beat.
const ROAST =
  "The AI promised to replace me, then asked me to check its work for free.";

// The stored line must already be exactly the line: no leading/trailing
// whitespace is silently trimmed away.
if (ROAST !== ROAST.trim()) {
  throw new Error("roast has leading or trailing whitespace");
}

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("roast must be a single line");
  }
  // The gate counts characters, not bytes: count code points.
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`roast is ${chars} characters, must be 1-160`);
  }
  // Valid UTF-8: encoding then strictly decoding must round-trip exactly.
  const encoded = new TextEncoder().encode(line);
  if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== line) {
    throw new Error("roast is not valid UTF-8");
  }
}

const line = ROAST.trim();
checkLine(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Prove the write: read it back and compare byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the roast");
}
