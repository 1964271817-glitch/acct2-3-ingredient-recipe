import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered. The winner (first) wins because: The winner names exactly three cheap ingredients up front, gives the one trick (foaming brown butter, peas blistered in 90 seconds), a serving move (piled on toast) and a price anchor ($28 bistro side) so the reader can taste the gap between cost and result.
const candidates: string[] = [
  "Brown butter + frozen peas + parmesan: fry peas in foaming butter till blistered, shower parmesan, serve over toast - tastes like a $28 bistro side.",
  "Eggs + chilli crisp + rice: jammy eggs over hot rice, chilli crisp spooned on top - tastes like a late-night Tokyo counter.",
  "Potatoes + butter + garlic: crush boiled potatoes flat, fry in garlic butter till lacy - tastes like a steakhouse side.",
  "Yoghurt + honey + walnuts: salted yoghurt, warm honey, toasted walnuts - tastes like a hotel breakfast you paid too much for.",
];

function validateEntry(entry: string, label: string): void {
  if (entry.length < 1 || entry.length > 160) {
    throw new Error(`${label} must be 1-160 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error(`${label} must not have leading or trailing whitespace`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
