<script setup lang="ts">
import PublicGoogleSheetsParser from "public-google-sheets-parser";

type Round = {
  label: string;
  value: string;
  content: { table: number; grouped: TablePlayer[] }[];
};

const parser = new PublicGoogleSheetsParser(
  "1dL4cYaN3_5p7RGndKyIg14YcEwwcZSMedk5-QCJfMBE",
  { sheetName: "Display_Match_Up", useFormat: true }
);
const rounds = ref<Round[]>([]);
const loading = ref(true);
parser
  .parse()
  .then((data) => {
    rounds.value = data.map((row, index) => ({
      label: roundLabel(index),
      value: String(index),
      content: Object.values(row).map((value, i) => ({
        table: i,
        grouped: parseTablePlayers(value),
      })),
    }));
  })
  .finally(() => (loading.value = false));

// Player filter, kept in the URL (?player=A05) so it can be shared
const route = useRoute();
const router = useRouter();
const selected = ref<string | undefined>(
  (route.query.player as string) || undefined
);

const playerOptions = computed(() => {
  const byId = new Map<string, string>();
  for (const round of rounds.value)
    for (const entry of round.content)
      for (const p of entry.grouped) if (p.name) byId.set(p.id, p.name);
  return [...byId]
    .map(([id, name]) => ({ label: `${name} (${id})`, value: id }))
    .sort((a, b) => a.label.localeCompare(b.label));
});

const visibleRounds = computed(() => {
  if (!selected.value) return rounds.value;
  return rounds.value
    .map((round) => ({
      ...round,
      content: round.content.filter((e) =>
        e.grouped.some((p) => p.id === selected.value)
      ),
    }))
    .filter((round) => round.content.length);
});

// Open everything while filtering; otherwise just the first round
const active = ref<string[]>(["0"]);
watch(
  [selected, visibleRounds],
  () => {
    active.value = selected.value
      ? visibleRounds.value.map((r) => r.value)
      : ["0"];
  },
  { immediate: true }
);
watch(selected, (id) => {
  router.replace({ query: id ? { player: id } : {} });
});
</script>

<template>
  <div class="min-h-dvh bg-muted pb-24 text-highlighted">
    <!-- Header + filter -->
    <div class="sticky top-0 z-10 border-b border-default bg-default">
      <div class="flex items-center px-2 py-2">
        <button
          class="flex size-10 items-center justify-center rounded-md text-toned hover:bg-elevated"
          aria-label="Back"
          @click="router.push('/')"
        >
          <UIcon name="i-lucide-chevron-left" class="size-6" />
        </button>
        <div class="flex-1 text-center">
          <p
            class="text-[11px] font-semibold uppercase tracking-wide text-muted"
          >
            IIRC 2026
          </p>
          <h1 class="text-sm font-semibold">Table Results</h1>
        </div>
        <div class="size-10" />
      </div>
      <div class="mx-auto flex max-w-xl gap-2 px-4 pb-3">
        <USelectMenu
          v-model="selected"
          :items="playerOptions"
          value-key="value"
          placeholder="Filter by player…"
          :search-input="{ placeholder: 'Search name or ID…' }"
          icon="i-lucide-user-search"
          class="flex-1"
        />
        <UButton
          v-if="selected"
          color="neutral"
          variant="outline"
          icon="i-lucide-x"
          aria-label="Clear player filter"
          @click="selected = undefined"
        />
      </div>
    </div>

    <div class="mx-auto max-w-xl p-4">
      <div v-if="loading" class="flex flex-col gap-3">
        <USkeleton v-for="n in 5" :key="n" class="h-12 w-full rounded-lg" />
      </div>
      <p
        v-else-if="selected && !visibleRounds.length"
        class="py-8 text-center text-sm text-muted"
      >
        No tables for this player yet.
      </p>

      <UAccordion
        v-model="active"
        type="multiple"
        :items="visibleRounds"
        :ui="{
          root: 'flex flex-col gap-3',
          item: 'overflow-hidden rounded-lg border border-default bg-default border-b',
          header: 'bg-secondary',
          trigger: 'px-4 py-3 text-base font-semibold text-white',
          content: 'p-3',
        }"
      >
        <template #content="{ item }">
          <div class="flex flex-col gap-3">
            <div
              v-for="entry in item.content"
              :key="entry.table"
              class="overflow-hidden rounded-md border border-default"
            >
              <h3
                class="bg-elevated px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-toned"
              >
                Table {{ entry.table + 1 }}
              </h3>
              <button
                v-for="(each, ii) in entry.grouped"
                :key="ii"
                class="flex w-full items-center gap-3 border-t border-muted px-3 py-2 text-left text-sm first-of-type:border-t-0"
                :class="
                  each.id === selected
                    ? 'bg-amber-100 dark:bg-amber-500/20 font-semibold'
                    : 'hover:bg-muted'
                "
                @click="router.push(`/profile/${each.id}`)"
              >
                <span
                  class="flex size-6 shrink-0 items-center justify-center rounded bg-primary text-xs font-bold text-white"
                  :title="`Seat ${seatOf(ii)}`"
                >
                  {{ seatOf(ii) }}
                </span>
                <span class="flex-1 truncate">{{ each.name }}</span>
                <span class="font-semibold tabular-nums">{{ each.score }}</span>
              </button>
            </div>
          </div>
        </template>
      </UAccordion>
    </div>
  </div>
</template>
