<script setup lang="ts">
type PlayerRow = {
  kind: "player";
  no: string;
  name: string;
  scoreTotalP: string;
  playerID: string;
  country: string;
};
// A text line in the sheet, e.g. "Top 16 players will move to the Semi-Final…"
type ThresholdRow = { kind: "threshold"; text: string };

const rows = ref<(PlayerRow | ThresholdRow)[]>([]);
const loading = ref(true);
const failed = ref(false);

fetchSheetCsv(SHEET_GIDS.Display_Leaderboard_P)
  .then((data) => {
    rows.value = data.map((r) => {
      const isThreshold =
        r.no && !/^\d+$/.test(r.no) && !r.playerID && !r.name;
      return isThreshold
        ? { kind: "threshold", text: r.no }
        : ({ kind: "player", ...r } as PlayerRow);
    });
  })
  .catch(() => (failed.value = true))
  .finally(() => (loading.value = false));

const router = useRouter();
</script>

<template>
  <div class="min-h-dvh bg-gray-50 pb-24 text-gray-900">
    <!-- Header (same as Table Results) -->
    <div
      class="sticky top-0 z-10 flex items-center border-b border-gray-200 bg-white px-2 py-2"
    >
      <button
        class="flex size-10 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100"
        aria-label="Back"
        @click="router.push('/')"
      >
        <UIcon name="i-lucide-chevron-left" class="size-6" />
      </button>
      <div class="flex-1 text-center">
        <p
          class="text-[11px] font-semibold uppercase tracking-wide text-gray-500"
        >
          IIRC 2026
        </p>
        <h1 class="text-sm font-semibold">Leaderboard</h1>
      </div>
      <div class="size-10" />
    </div>

    <div class="mx-auto max-w-xl p-4">
    <div class="overflow-hidden rounded-lg border border-gray-200 bg-white">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b border-gray-200 bg-gray-100 text-left text-xs uppercase tracking-wide text-gray-600">
          <th class="w-16 px-4 py-3.5 text-center font-semibold">Rank</th>
          <th class="px-4 py-3.5 font-semibold">Name</th>
          <th class="w-24 px-4 py-3.5 text-center font-semibold">Score</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="3" class="px-4 py-6 text-center text-gray-500">
            Loading…
          </td>
        </tr>
        <tr v-else-if="failed">
          <td colspan="3" class="px-4 py-6 text-center text-gray-500">
            Couldn't load the leaderboard. Please refresh.
          </td>
        </tr>
        <template v-for="(row, i) in rows" :key="i">
          <tr v-if="row.kind === 'threshold'">
            <td colspan="3" class="bg-secondary px-4 py-2 text-center text-xs font-semibold text-white">
              {{ row.text }}
            </td>
          </tr>
          <tr
            v-else
            class="cursor-pointer border-b border-gray-200 hover:bg-gray-50"
            @click="router.push(`/profile/${row.playerID}`)"
          >
            <td class="px-4 py-4 text-center text-lg font-medium">
              {{ row.no }}
            </td>
            <td class="px-4 py-4">
              <p class="font-medium text-highlighted">{{ row.name }}</p>
              <img
                v-if="row.country"
                :src="`https://purecatamphetamine.github.io/country-flag-icons/3x2/${row.country}.svg`"
                :alt="row.country"
                class="mt-1 h-6 w-8 border border-gray-200 object-cover"
              />
            </td>
            <td class="px-4 py-4 text-center font-medium">
              {{ row.scoreTotalP }}
            </td>
          </tr>
        </template>
      </tbody>
    </table>
    </div>
    </div>
  </div>
</template>
