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
parser.parse().then((data) => {
  rounds.value = data.map((row, index) => ({
    label: roundLabel(index),
    value: String(index),
    content: Object.values(row).map((value, i) => ({
      table: i,
      grouped: parseTablePlayers(value),
    })),
  }));
});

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
  <div class="min-h-dvh bg-primary">
    <div class="sticky top-0 z-10 flex gap-2 bg-white p-2 shadow-sm">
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
    <p
      v-if="selected && rounds.length && !visibleRounds.length"
      class="p-4 text-center text-white"
    >
      No tables for this player yet.
    </p>
    <UAccordion
      v-model="active"
      type="multiple"
      :items="visibleRounds"
      :ui="{
        item: 'text-gray-800 bg-gray-100 border-secondary last:border-b-0',
        trigger: 'px-2 text-xl bg-secondary text-white',
      }"
    >
      <template #content="{ item }">
        <div
          v-for="entry in item.content"
          :key="entry.table"
          class="flex flex-col justify-center border border-secondary"
        >
          <div class="bg-[#99484c]">
            <h5 class="p-2 text-lg font-semibold text-white">
              Table {{ entry.table + 1 }}
            </h5>
          </div>
          <div
            v-for="(each, ii) in entry.grouped"
            :key="ii"
            class="p-2 flex items-center gap-3"
            :class="{ 'bg-amber-100 font-semibold': each.id === selected }"
          >
            <span
              class="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-bold text-white"
              :title="`Seat ${seatOf(ii)}`"
            >
              {{ seatOf(ii) }}
            </span>
            <p
              @click="router.push(`/profile/${each.id}`)"
              class="flex-1 cursor-pointer"
            >
              {{ each.name }}
            </p>
            <p class="font-semibold">{{ each.score }}</p>
          </div>
        </div>
      </template>
    </UAccordion>
    <UBanner class="h-[50px]" title=" " />
  </div>
</template>
