import { mkdirSync, writeFileSync } from "node:fs";

// Why the first line wins, in order of impact:
// 1. Exactly three ingredients up front, all cheap and shelf-stable
//    or fridge-basic: miso, butter, cabbage. Nothing to shop for.
// 2. The technique is the luxury: wedges seared hard so the edges
//    char, then miso butter melted into that char. One pan, one
//    move, and the reader can picture the crust.
// 3. The $32 chef's-counter anchor prices the gap between a cabbage
//    and a tasting-menu side, which is the whole bounty in one
//    number.
const candidates: string[] = [
  "Miso + butter + cabbage: sear wedges hard, melt miso butter into the char, spoon over - tastes like a $32 chef's-counter side.",
  "Eggs + feta + chilli crisp: fry feta till lacy, crack eggs over, chilli crisp on top - tastes like a $24 brunch plate.",
  "Rice + soy + sesame: crisp leftover rice, soy till edges caramelise, sesame over - tastes like a Tokyo alley at midnight.",
  "Dates + butter + sea salt: warm dates in brown butter, salt flakes over - tastes like sticky toffee pudding, minus effort.",
];

const MAX_LENGTH = 160;

// One line, at most 160 characters. Every candidate is checked, not
// just the winner, so a future reorder can never promote a bad line.
function validateEntry(entry: string, label: string): void {
  const problems: string[] = [];
  if (entry.length < 1 || entry.length > MAX_LENGTH) {
    problems.push(`length ${entry.length} is outside 1-${MAX_LENGTH}`);
  }
  if (entry !== entry.trim()) problems.push("leading/trailing whitespace");
  if (/[\r\n\t]/.test(entry)) problems.push("contains newline or tab");
  if (/ {2,}/.test(entry)) problems.push("contains doubled spaces");
  // Iteration: hardened after the rewrite - a recipe line must end
  // as a finished sentence and stay plain ASCII, so smart quotes or
  // a truncated paste can never reach /output/entry.txt unnoticed.
  if (!entry.endsWith(".")) problems.push("must end with a period");
  if (/[^\x20-\x7e]/.test(entry)) problems.push("must be printable ASCII");
  if (problems.length > 0) {
    throw new Error(`${label} invalid: ${problems.join("; ")}`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

if (new Set(candidates).size !== candidates.length) {
  throw new Error("Candidates must be unique");
}

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
