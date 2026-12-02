<script setup lang="ts">
// Bottom tab bar shown on every page
const route = useRoute();
const tabs = [
  { to: "/", label: "Home", icon: "i-lucide-house" },
  { to: "/leaderboard", label: "Leaderboard", icon: "i-lucide-trophy" },
  { to: "/table-result", label: "Tables", icon: "i-lucide-layout-grid" },
];
const isActive = (to: string) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to);
</script>

<template>
  <nav
    class="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)]"
  >
    <div class="mx-auto flex max-w-xl">
      <NuxtLink
        v-for="tab in tabs"
        :key="tab.to"
        :to="tab.to"
        class="flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium"
        :class="isActive(tab.to) ? 'text-primary' : 'text-gray-500'"
      >
        <span
          class="flex h-7 w-12 items-center justify-center rounded-full"
          :class="isActive(tab.to) && 'bg-primary/10'"
        >
          <UIcon :name="tab.icon" class="size-5" />
        </span>
        {{ tab.label }}
      </NuxtLink>
    </div>
  </nav>
</template>
