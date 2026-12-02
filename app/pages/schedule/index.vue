<script setup lang="ts">
const router = useRouter();
</script>

<template>
  <div class="min-h-dvh bg-gray-50 pb-24 text-gray-900">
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
        <h1 class="text-sm font-semibold">Schedule</h1>
      </div>
      <div class="size-10" />
    </div>

    <div class="mx-auto flex max-w-xl flex-col gap-3 p-4">
      <section
        v-for="day in SCHEDULE"
        :key="day.day"
        class="overflow-hidden rounded-lg border border-gray-200 bg-white"
      >
        <h2 class="bg-secondary px-4 py-3 text-base font-semibold text-white">
          {{ day.day }}
        </h2>
        <div
          v-for="([time, title, isBreak], i) in day.items"
          :key="i"
          class="flex items-center gap-4 border-t border-gray-100 px-4 py-2.5 text-sm first-of-type:border-t-0"
          :class="isBreak ? 'bg-gray-50 text-gray-600' : ''"
        >
          <span class="w-28 shrink-0 tabular-nums text-gray-500">{{ time }}</span>
          <span :class="isBreak ? 'font-medium' : 'font-semibold'">{{ title }}</span>
        </div>
      </section>
    </div>
  </div>
</template>
