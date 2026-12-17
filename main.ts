import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { sentence } from "./sentence.ts";

const OUTPUT = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

export function validate(text: string): { ok: boolean; reason: string; length: number } {
  const length = text.length;
  if (length === 0) return { ok: false, reason: "empty", length };
  if (length > 199) return { ok: false, reason: "too long", length };
  if (/\s$/.test(text)) return { ok: false, reason: "trailing whitespace", length };
  return { ok: true, reason: "ok", length };
}

function main(): void {
  const text = sentence;
  if (/\s$/.test(sentence) || sentence.length < 1 || sentence.length > 199) {
    throw new Error("sentence must be 1-199 characters with no trailing whitespace");
  }
  const check = validate(text);
  if (!check.ok) {
    throw new Error(`invalid entry (${check.reason})`);
  }
  mkdirSync(dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, text + "\n", "utf8");
  console.log(`wrote ${OUTPUT}`);
  console.log(`${check.length} characters`);
}

main();