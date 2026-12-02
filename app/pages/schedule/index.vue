<script setup lang="ts">
const router = useRouter();
</script>

<template>
  <div class="min-h-dvh bg-muted pb-24 text-highlighted">
    <div
      class="sticky top-0 z-10 flex items-center border-b border-default bg-default px-2 py-2"
    >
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
        <h1 class="text-sm font-semibold">Schedule</h1>
      </div>
      <div class="size-10" />
    </div>

    <div class="mx-auto flex max-w-xl flex-col gap-3 p-4">
      <section
        v-for="day in SCHEDULE"
        :key="day.day"
        class="overflow-hidden rounded-lg border border-default bg-default"
      >
        <h2 class="bg-secondary px-4 py-3 text-base font-semibold text-white">
          {{ day.day }}
        </h2>
        <div
          v-for="([time, title, isBreak], i) in day.items"
          :key="i"
          class="flex items-center gap-4 border-t border-muted px-4 py-2.5 text-sm first-of-type:border-t-0"
          :class="isBreak ? 'bg-muted text-toned' : ''"
        >
          <span class="w-28 shrink-0 tabular-nums text-muted">{{ time }}</span>
          <span :class="isBreak ? 'font-medium' : 'font-semibold'">{{ title }}</span>
        </div>
      </section>
    </div>
  </div>
</template>
