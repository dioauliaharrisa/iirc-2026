<script setup lang="ts">
import PublicGoogleSheetsParser from "public-google-sheets-parser";

const SHEET_ID = "1dL4cYaN3_5p7RGndKyIg14YcEwwcZSMedk5-QCJfMBE";
const sheet = (sheetName: string) =>
  new PublicGoogleSheetsParser(SHEET_ID, { sheetName, useFormat: true });

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

// Name and country
const player = ref<{ name: string; country: string } | null>(null);
sheet("Display_Profile_P1")
  .parse()
  .then((data) => {
    const row = data.find((r) => r.id === id);
    if (row) player.value = { name: row.name, country: row.country };
  });

// Totals and rates
const stats = ref<Record<string, string> | null>(null);
sheet("Display_Profile_P2")
  .parse()
  .then((data) => {
    stats.value = data.find((r) => r.id === id) ?? null;
  });

// Every table this player sat at, per hanchan
type Match = { label: string; table: string; players: TablePlayer[] };
const matches = ref<Match[]>([]);
const loadingMatches = ref(true);

const generateTableName = (i: number, label: string) => {
  if (label === "Hanchan 11" || label === "Hanchan 12") {
    if (i === 0) return "Final Table 1";
    if (i === 1) return "Final Table 2";
  }
  return `Table ${i + 1}`;
};

sheet("Display_Match_Up")
  .parse()
  .then((data) => {
    const result: Match[] = [];
    data.forEach((row, index) => {
      const label = `Hanchan ${index + 1}`;
      Object.values(row).forEach((value, i) => {
        const players = parseTablePlayers(value);
        if (players.some((p) => p.id === id))
          result.push({ label, table: generateTableName(i, label), players });
      });
    });
    matches.value = result;
  })
  .finally(() => (loadingMatches.value = false));

// Helpers
const toNumber = (v: unknown) => {
  const text = String(v ?? "").replace(/[+,%\s]/g, "");
  if (!text) return null;
  const n = Number(text);
  return Number.isFinite(n) ? n : null;
};
const signed = (v: unknown) => {
  const n = toNumber(v);
  if (n === null) return "–";
  return `${n > 0 ? "+" : ""}${n.toFixed(1)}`;
};
// No "+" sign; whole numbers as "34,000"
const plain = (v: unknown) => {
  const n = toNumber(v);
  if (n === null) return "–";
  return Number.isInteger(n) ? n.toLocaleString("en-US") : n.toFixed(1);
};
const scoreClass =(v: unknown) => {
  const n = toNumber(v);
  if (!n) return "text-gray-900";
  return n > 0 ? "text-emerald-600" : "text-secondary";
};
const show = (v: unknown) => (v === undefined || v === "" ? "–" : String(v));

// Placings
const placings = computed(() => {
  const s = stats.value ?? {};
  return [
    { label: "1st", count: toNumber(s.firstTotal) ?? 0 },
    { label: "2nd", count: toNumber(s.secondTotal) ?? 0 },
    { label: "3rd", count: toNumber(s.thirdTotal) ?? 0 },
    { label: "4th", count: toNumber(s.lastTotal) ?? 0 },
  ];
});
const gamesPlayed = computed(() =>
  placings.value.reduce((sum, p) => sum + p.count, 0)
);
const percent = (count: number) =>
  gamesPlayed.value ? `${((count / gamesPlayed.value) * 100).toFixed(2)}%` : "–";

const details = computed(() => {
  const s = stats.value ?? {};
  return [
    { label: "Games played", value: String(gamesPlayed.value) },
    { label: "Total", value: signed(s.totalPoint), tone: scoreClass(s.totalPoint) },
    { label: "Raw points", value: signed(s.totalRawPoint) },
    { label: "Uma", value: signed(s.totalUmaPoint) },
    { label: "Penalty", value: show(s.totalPenaltyPoint) },
    { label: "Average score", value: plain(s.averagePoint) },
    { label: "Highest score", value: plain(s.highestPoint) },
    { label: "Lowest score", value: plain(s.lowestPoint) },
    { label: "Top 2 rate", value: show(s.rentaiRate) },
    { label: "4th avoidance", value: show(s.fourthAvoidanceRate ?? s["4thAvoidanceRate"]) },
    { label: "Average rank", value: show(s.averageRank) },
  ];
});

// Score trend: running total after each hanchan that has a score
const trend = computed(() => {
  let total = 0;
  const points: { label: string; total: number }[] = [];
  for (const match of matches.value) {
    const me = match.players.find((p) => p.id === id);
    const score = toNumber(me?.score);
    if (score === null) continue;
    total += score;
    points.push({ label: match.label.replace("Hanchan ", "H"), total });
  }
  return points;
});

const chart = computed(() => {
  const W = 320;
  const H = 160;
  const pad = { l: 36, r: 8, t: 8, b: 20 };
  const values = [0, ...trend.value.map((p) => p.total)];
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 10;
    max += 10;
  }
  const x = (i: number) =>
    pad.l + (i * (W - pad.l - pad.r)) / Math.max(values.length - 1, 1);
  const y = (v: number) =>
    pad.t + ((max - v) * (H - pad.t - pad.b)) / (max - min);
  const ticks = Array.from({ length: 5 }, (_, i) => min + ((max - min) * i) / 4);
  return {
    W,
    H,
    pad,
    zeroY: y(0),
    ticks: ticks.map((v) => ({ v: Math.round(v), y: y(v) })),
    path: values.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" "),
    dots: values.slice(1).map((v, i) => ({
      x: x(i + 1),
      y: y(v),
      label: trend.value[i]!.label,
    })),
  };
});
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-24 text-gray-900">
    <!-- Top bar -->
    <div
      class="sticky top-0 z-10 flex items-center border-b border-gray-200 bg-white px-2 py-2"
    >
      <button
        class="flex size-10 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100"
        aria-label="Back"
        @click="router.back()"
      >
        <UIcon name="i-lucide-chevron-left" class="size-6" />
      </button>
      <div class="flex-1 text-center">
        <p class="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
          IIRC 2026
        </p>
        <p class="text-sm font-semibold">{{ player?.name ?? id }}</p>
      </div>
      <div class="size-10" />
    </div>

    <div class="mx-auto flex max-w-xl flex-col gap-4 p-4">
      <!-- Summary -->
      <section class="rounded-lg border border-gray-200 bg-white p-4">
        <div class="flex items-center gap-3">
          <span
            class="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-bold text-white"
          >
            {{ id }}
          </span>
          <div class="min-w-0 flex-1">
            <USkeleton v-if="!player" class="h-6 w-40" />
            <h1 v-else class="truncate text-lg font-semibold">
              {{ player.name }}
            </h1>
          </div>
          <img
            v-if="player?.country"
            :src="`https://purecatamphetamine.github.io/country-flag-icons/3x2/${player.country}.svg`"
            :alt="player.country"
            class="h-5 rounded-sm border border-gray-200"
          />
        </div>
        <div class="mt-4 grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
          <div>
            <p
              class="text-2xl font-bold tabular-nums"
              :class="scoreClass(stats?.totalPoint)"
            >
              {{ stats ? signed(stats.totalPoint) : "…" }}
            </p>
            <p class="text-xs text-gray-500">Total score</p>
          </div>
          <div>
            <p class="text-2xl font-bold tabular-nums">
              {{ stats ? gamesPlayed : "…" }}
            </p>
            <p class="text-xs text-gray-500">Games played</p>
          </div>
        </div>
      </section>

      <!-- Score trend -->
      <section class="rounded-lg border border-gray-200 bg-white p-4">
        <h2 class="mb-3 text-sm font-semibold">Score trend</h2>
        <div
          v-if="!trend.length"
          class="flex h-40 items-center justify-center rounded-md bg-gray-50 text-sm text-gray-500"
        >
          {{ loadingMatches ? "Loading…" : "Shows up after the first hanchan." }}
        </div>
        <svg
          v-else
          :viewBox="`0 0 ${chart.W} ${chart.H}`"
          class="w-full"
          role="img"
          aria-label="Running total after each hanchan"
        >
          <g v-for="t in chart.ticks" :key="t.y">
            <line
              :x1="chart.pad.l"
              :x2="chart.W - chart.pad.r"
              :y1="t.y"
              :y2="t.y"
              stroke="#e5e7eb"
            />
            <text
              :x="chart.pad.l - 4"
              :y="t.y + 3"
              text-anchor="end"
              class="fill-gray-400 text-[9px]"
            >
              {{ t.v }}
            </text>
          </g>
          <line
            :x1="chart.pad.l"
            :x2="chart.W - chart.pad.r"
            :y1="chart.zeroY"
            :y2="chart.zeroY"
            stroke="#9ca3af"
            stroke-dasharray="3 3"
          />
          <path
            :d="chart.path"
            fill="none"
            stroke="var(--ui-primary)"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <g v-for="d in chart.dots" :key="d.label">
            <circle :cx="d.x" :cy="d.y" r="3" fill="var(--ui-primary)" />
            <text
              :x="d.x"
              :y="chart.H - 6"
              text-anchor="middle"
              class="fill-gray-400 text-[9px]"
            >
              {{ d.label }}
            </text>
          </g>
        </svg>
      </section>

      <!-- Detailed results -->
      <section class="rounded-lg border border-gray-200 bg-white p-4">
        <h2 class="mb-3 text-sm font-semibold">Detailed results</h2>
        <div
          class="grid grid-cols-2 overflow-hidden rounded-md border border-gray-200"
        >
          <div
            v-for="item in details"
            :key="item.label"
            class="flex items-center justify-between gap-2 border-b border-gray-200 px-3 py-3 odd:border-r"
          >
            <span class="text-xs text-gray-500">{{ item.label }}</span>
            <span
              class="text-sm font-semibold tabular-nums"
              :class="item.tone"
            >
              <USkeleton v-if="!stats" class="h-4 w-10" />
              <template v-else>{{ item.value }}</template>
            </span>
          </div>
          <div
            v-for="p in placings"
            :key="p.label"
            class="flex items-center justify-between gap-2 border-b border-gray-200 px-3 py-3 odd:border-r"
          >
            <span class="text-xs text-gray-500">
              {{ p.label }}
              <span class="text-gray-400">({{ p.count }}×)</span>
            </span>
            <span class="text-sm font-semibold tabular-nums">
              {{ percent(p.count) }}
            </span>
          </div>
        </div>
      </section>

      <!-- Games -->
      <section class="rounded-lg border border-gray-200 bg-white p-4">
        <h2 class="mb-3 text-sm font-semibold">Games</h2>
        <div v-if="loadingMatches" class="flex flex-col gap-2">
          <USkeleton v-for="n in 3" :key="n" class="h-10 w-full" />
        </div>
        <p v-else-if="!matches.length" class="text-sm text-gray-500">
          No games yet.
        </p>
        <div v-else class="flex flex-col gap-3">
          <div
            v-for="match in matches"
            :key="match.label"
            class="overflow-hidden rounded-md border border-gray-200"
          >
            <div
              class="flex items-center justify-between bg-gray-50 px-3 py-2 text-xs font-semibold"
            >
              <span>{{ match.label }}</span>
              <span class="text-gray-500">{{ match.table }}</span>
            </div>
            <button
              v-for="(p, seat) in match.players"
              :key="p.id"
              class="flex w-full items-center gap-3 border-t border-gray-100 px-3 py-2 text-left text-sm"
              :class="p.id === id ? 'bg-primary/5 font-semibold' : 'hover:bg-gray-50'"
              @click="p.id !== id && router.push(`/profile/${p.id}`)"
            >
              <span
                class="flex size-6 shrink-0 items-center justify-center rounded bg-primary text-xs font-bold text-white"
                :title="`Seat ${seatOf(seat)}`"
              >
                {{ seatOf(seat) }}
              </span>
              <span class="flex-1 truncate">{{ p.name }}</span>
              <span class="tabular-nums" :class="scoreClass(p.score)">
                {{ p.score || "–" }}
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
