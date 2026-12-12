import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered. The winner (first) wins because: The winner names exactly three cheap ingredients up front, gives the one trick (foaming brown butter, peas blistered in 90 seconds), a serving move (piled on toast) and a price anchor ($28 bistro side) so the reader can taste the gap between cost and result.
//
// Iteration 2: v1 said 'fry peas till blistered' with no timing. The rewrite adds the 90-second blister and 'pile on toast', making it cookable at a glance inside 160 characters; validation was hardened at the same time.
const candidates: string[] = [
  "Brown butter + frozen peas + parmesan: 90 seconds in foaming butter till peas blister, shower parmesan, pile on toast - tastes like a $28 bistro side.",
  "Eggs + chilli crisp + rice: jammy eggs over hot rice, chilli crisp spooned on top - tastes like a late-night Tokyo counter.",
  "Potatoes + butter + garlic: crush boiled potatoes flat, fry in garlic butter till lacy - tastes like a steakhouse side.",
  "Yoghurt + honey + walnuts: salted yoghurt, warm honey, toasted walnuts - tastes like a hotel breakfast you paid too much for.",
];

// The gate allows one line of at most 160 characters. Length alone
// is not enough: a stray newline, leading/trailing whitespace or doubled
// spaces would slip past a length check and break the one-line format,
// so reject each explicitly. Every candidate is validated, not just the
// winner, so reordering can never promote an invalid line.
function validateEntry(entry: string, label: string): void {
  if (entry.length < 1 || entry.length > 160) {
    throw new Error(`${label} must be 1-160 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error(`${label} must not have leading or trailing whitespace`);
  }
  if (/[\r\n\t]/.test(entry)) {
    throw new Error(`${label} must be a single line (no newline or tab)`);
  }
  if (/ {2,}/.test(entry)) {
    throw new Error(`${label} must not contain doubled spaces`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

if (new Set(candidates).size !== candidates.length) {
  throw new Error("Candidates must be unique");
}

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
