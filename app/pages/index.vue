<script setup lang="ts">
// Logo rows under the menu (files in public/logos).
const sponsorGroups = [
  {
    label: "Organized by",
    size: "h-24 w-24",
    logos: [{ name: "Riichi Indonesia", src: "/logos/riichi-indonesia.svg" }],
  },
  {
    label: "Mainly sponsored by",
    size: "h-24 w-40",
    logos: [
      { name: "Toko Mahjong", src: "/logos/toko-mahjong.svg" },
      { name: "Riichi City", src: "/logos/riichi-city.png" },
    ],
  },
  {
    label: "Supported by",
    size: "h-14 w-24",
    logos: [
      { name: "XTEN", src: "/logos/xten.svg" },
      { name: "Treyo", src: "/logos/treyo.svg" },
      { name: "CLUE Board Game Cafe", src: "/clue logo high res.png" },
    ],
  },
];
// Schedule data lives in app/utils/schedule.ts
const schedule = SCHEDULE;
</script>

<template>
  <!-- Always white: the logos are dark artwork made for a light background -->
  <div class="min-h-dvh bg-white text-gray-900">
    <img
      class="mx-auto block w-[min(60vh,90vw)] p-6"
      src="/logos/iirc.png"
      alt="Indonesia International Riichi Championship 2026"
    />
    <div
      class="grid grid-cols-3 place-items-center bg-secondary h-[12vh] text-center text-white font-bold text-base sm:text-xl"
    >
      <UModal
        scrollable
        title="Schedule"
        :close="{
          color: 'primary',
          variant: 'outline',
        }"
      >
        <div>Schedule</div>
        <template #body>
          <UCard
            class="max-w-2xl mx-auto text-sm text-white h-[50vh] overflow-y-auto"
          >
            <div v-for="(day, d) in schedule" :key="d" class="mb-6">
              <h2 class="text-lg font-bold text-center bg-primary py-2">
                {{ day.day }}
              </h2>
              <div
                class="grid grid-cols-2 gap-x-6 gap-y-2 bg-gray-100 p-4 text-gray-900"
              >
                <template v-for="(item, i) in day.items" :key="i">
                  <div :class="{ 'font-bold': item[2] }">{{ item[0] }}</div>
                  <div :class="{ 'font-bold': item[2] }">{{ item[1] }}</div>
                </template>
              </div>
            </div>
          </UCard>
        </template>
      </UModal>

      <div class="cursor-pointer" @click="$router.push('leaderboard')">
        Leaderboard
      </div>
      <div class="cursor-pointer" @click="$router.push('table-result')">
        Table Results
      </div>
    </div>
    <div class="flex flex-col gap-6 px-4 py-6 text-center">
      <div v-for="group in sponsorGroups" :key="group.label">
        <p class="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
          {{ group.label }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-6">
          <img
            v-for="logo in group.logos"
            :key="logo.name"
            :src="logo.src"
            :alt="logo.name"
            :class="group.size"
            class="object-contain"
          />
        </div>
      </div>
    </div>
    <UBanner class="h-[50px]" title=" " />
  </div>
</template>
