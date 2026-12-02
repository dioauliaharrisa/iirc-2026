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
    size: "h-24 w-36",
    logos: [
      { name: "Toko Mahjong", src: "/logos/toko-mahjong.svg" },
      { name: "Riichi City", src: "/logos/riichi-city.png" },
    ],
  },
  {
    label: "Supported by",
    size: "h-14 w-20",
    logos: [
      { name: "XTEN", src: "/logos/xten.svg" },
      { name: "Treyo", src: "/logos/treyo.svg" },
      { name: "CLUE Board Game Cafe", src: "/clue logo high res.png" },
    ],
  },
];
</script>

<template>
  <!-- In dark mode the logos sit on white panels: they're dark artwork -->
  <div class="min-h-dvh bg-default pb-24 text-highlighted">
    <div class="p-4 dark:pt-6">
      <img
        class="mx-auto block w-[min(60vh,90vw)] p-2 dark:rounded-2xl dark:bg-white dark:p-4"
        src="/logos/iirc.png"
        alt="Indonesia International Riichi Championship 2026"
      />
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
            class="object-contain dark:box-content dark:rounded-xl dark:bg-white dark:p-2"
          />
        </div>
      </div>
    </div>
  </div>
</template>
