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
</script>

<template>
  <!-- Always white: the logos are dark artwork made for a light background -->
  <div class="min-h-dvh bg-white pb-24 text-gray-900">
    <img
      class="mx-auto block w-[min(60vh,90vw)] p-6"
      src="/logos/iirc.png"
      alt="Indonesia International Riichi Championship 2026"
    />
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
  </div>
</template>
