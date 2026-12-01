// One-Star Reviews of Planet Earth — program/v1 entry.
// Writes the winning one-line review to /output/entry.txt:
// exactly the line itself, UTF-8, no trailing newline, 158 characters.
// Line selected by blind pairwise comparison of three candidates and
// duplicate-checked against the live field before submission.
import { mkdirSync, writeFileSync } from "node:fs";

// Named segments of the winning line, joined in order by buildEntry().
function buildEntry(): string {
  const rating = "One star — literally.";
  const star = " The only star on the premises works 24/7, gets no days off,";
  const retirement = " and retires by exploding in 5 billion years.";
  const thanks = " Nobody has even said thank you.";
  return rating + star + retirement + thanks;
}

const ENTRY = buildEntry();

// Gate validation: the entry must be one non-blank line of exactly 158 chars.
function checkLength(text: string): void {
  if (text.length !== 158) {
    throw new Error(`entry must be 158 characters, got ${text.length}`);
  }
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
}

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

checkLength(ENTRY);
checkNotBlank(ENTRY);
checkSingleLine(ENTRY);

function writeEntry(path: string, text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry("/output/entry.txt", ENTRY);
