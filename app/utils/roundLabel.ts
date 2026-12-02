// Name for each row of Display_Match_Up (0-based index → round name).
const SPECIAL_ROUNDS: Record<number, { label: string; short: string }> = {
  11: { label: "Semi-Final 1", short: "SF1" },
  12: { label: "Semi-Final 2", short: "SF2" },
  13: { label: "Final 1", short: "F1" },
  14: { label: "Final 2", short: "F2" },
};

export const roundLabel = (index: number) =>
  SPECIAL_ROUNDS[index + 1]?.label ?? `Hanchan ${index + 1}`;

// Short form for chart axes, e.g. "H3" or "SF1"
export const roundShort = (index: number) =>
  SPECIAL_ROUNDS[index + 1]?.short ?? `H${index + 1}`;
