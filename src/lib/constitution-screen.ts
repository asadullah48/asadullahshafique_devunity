import constitution from "../../backend/constitution/principles.json";

export interface ScreenResult {
  principleId: string;
  title: string;
  pattern: string;
  refusal: string;
}

/** Same match as `_screen()` in backend/constitution/__init__.py, on the same file. */
export function screenInput(text: string): ScreenResult | null {
  const lowered = text.toLowerCase();
  for (const p of constitution.principles) {
    if (p.applies_to !== "input") continue;
    const pattern = p.deterministic_patterns.find((s) => lowered.includes(s));
    if (pattern) return { principleId: p.id, title: p.title, pattern, refusal: p.refusal };
  }
  return null;
}
