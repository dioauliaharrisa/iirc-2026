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

// Options in the "More" sheet. Add or remove entries here.
const moreOptions = [
  {
    to: "/schedule",
    label: "Schedule",
    description: "Times for every hanchan, semi-final and final",
    icon: "i-lucide-calendar-clock",
  },
  {
    to: "/leaderboard",
    label: "Leaderboard",
    description: "Current standings",
    icon: "i-lucide-trophy",
  },
  {
    to: "/table-result",
    label: "Table Results",
    description: "Every table, or filter to one player",
    icon: "i-lucide-layout-grid",
  },
  {
    to: "/",
    label: "Home",
    description: "Sponsors and main menu",
    icon: "i-lucide-house",
  },
];
const moreOpen = ref(false);
const moreActive = computed(() => route.path.startsWith("/schedule"));

// Close the sheet after navigating
watch(
  () => route.fullPath,
  () => (moreOpen.value = false)
);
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

      <UDrawer v-model:open="moreOpen" title="More" :ui="{ container: 'pb-[calc(1rem+env(safe-area-inset-bottom))]' }">
        <button
          class="flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium"
          :class="moreOpen || moreActive ? 'text-primary' : 'text-gray-500'"
          aria-label="More options"
        >
          <span
            class="flex h-7 w-12 items-center justify-center rounded-full"
            :class="(moreOpen || moreActive) && 'bg-primary/10'"
          >
            <UIcon name="i-lucide-menu" class="size-5" />
          </span>
          More
        </button>

        <template #body>
          <div class="flex flex-col">
            <NuxtLink
              v-for="opt in moreOptions"
              :key="opt.to"
              :to="opt.to"
              class="flex items-center gap-3 rounded-md px-2 py-3 hover:bg-gray-50"
              @click="moreOpen = false"
            >
              <span
                class="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
              >
                <UIcon :name="opt.icon" class="size-5" />
              </span>
              <span class="flex-1">
                <span class="block text-sm font-semibold text-gray-900">
                  {{ opt.label }}
                </span>
                <span class="block text-xs text-gray-500">
                  {{ opt.description }}
                </span>
              </span>
              <UIcon name="i-lucide-chevron-right" class="size-4 text-gray-400" />
            </NuxtLink>
          </div>
        </template>
      </UDrawer>
    </div>
  </nav>
</template>
