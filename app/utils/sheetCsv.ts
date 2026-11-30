const SHEET_ID = "1dL4cYaN3_5p7RGndKyIg14YcEwwcZSMedk5-QCJfMBE";

// Tab ids (the "gid" in the sheet URL)
export const SHEET_GIDS = {
  Display_Leaderboard_P: 620986688,
} as const;

// Split CSV text into rows of cells (handles quotes and commas inside quotes).
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

/**
 * Reads a sheet tab as CSV. Unlike the gviz API this keeps text rows
 * (e.g. "Top 16 players will move to…") that sit in number columns.
 * Each row is an object keyed by the header row.
 */
export async function fetchSheetCsv(
  gid: number
): Promise<Record<string, string>[]> {
  const res = await fetch(
    `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${gid}`
  );
  if (!res.ok) throw new Error(`Sheet request failed: ${res.status}`);
  const [header = [], ...rows] = parseCsv(await res.text());
  return rows
    .filter((r) => r.some((c) => c.trim()))
    .map((r) =>
      Object.fromEntries(header.map((key, i) => [key.trim(), (r[i] ?? "").trim()]))
    );
}
