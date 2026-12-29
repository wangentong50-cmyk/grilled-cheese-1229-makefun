// One-line recipe for the perfect grilled cheese: low, slow, long strings.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe: string =
  "Butter the outside of two thick sourdough slices edge to edge, layer sharp cheddar with a whisper of Dijon between them, then toast low and slow in a dry pan, pressing gently, until both sides are deep golden and the cheese pulls away in long, unbroken strings.";

function assertOneLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("recipe must be exactly one non-empty line");
  }
  if (!trimmed.toLowerCase().includes("cheddar")) {
    throw new Error("recipe must name its cheese");
  }
  return trimmed;
}

const line = assertOneLine(recipe);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
