<template>
  <div
    class="min-h-screen p-6 transition"
    :class="state.theme === 'dark' ? 'bg-blue-900 text-white' : 'bg-white text-black'"
  >

    <!-- Header -->
    <div class="max-w-4xl mx-auto text-center mb-10">

      <h1 class="text-4xl font-bold mb-2">
        🎉 Events
      </h1>

      <p :class="state.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'">
        Discover upcoming events and stay updated with what’s happening.
      </p>

      <!-- Theme Toggle -->
      <button
        @click="toggleTheme"
        class="mt-4 px-5 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 transition"
      >
        Toggle Theme
      </button>

    </div>

<!-- Events List -->
<div class="max-w-4xl mx-auto grid gap-8">

  <div
    v-for="event in state.events"
    :key="event.id"
    class="group rounded-3xl p-7 shadow-xl border transition duration-300 hover:-translate-y-2"
    :class="state.theme === 'dark'
      ? 'bg-white/10 border-white/10'
      : 'bg-white border-gray-200'"
  >

    <!-- Header Section -->
    <div class="mb-5">

      <div class="flex justify-between items-start mb-2">

        <h2 class="text-2xl font-bold group-hover:text-yellow-300 transition">
          {{ event.title }}
        </h2>

        <span
          class="text-xs px-3 py-1 rounded-full font-semibold"
          :class="state.theme === 'dark'
            ? 'bg-yellow-400/20 text-yellow-300'
            : 'bg-yellow-100 text-yellow-700'"
        >
          EVENT
        </span>

      </div>

      <!-- Sub info line -->
      <p
        class="text-sm opacity-70"
        :class="state.theme === 'dark' ? 'text-gray-400' : 'text-gray-600'"
      >
        Organized event • Open for all participants
      </p>

    </div>

    <!-- Description -->
    <p
      class="mb-6 leading-relaxed text-base"
      :class="state.theme === 'dark' ? 'text-gray-300' : 'text-gray-700'"
    >
      {{ event.description }}
    </p>

    <!-- Divider -->
    <div
      class="h-px mb-5"
      :class="state.theme === 'dark' ? 'bg-white/10' : 'bg-gray-200'"
    ></div>

    <!-- Footer Info -->
    <div class="flex justify-between text-sm">

      <div class="flex items-center gap-2">
        <span>📍</span>
        <span :class="state.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'">
          {{ event.location }}
        </span>
      </div>

      <div class="flex items-center gap-2">
        <span>📅</span>
        <span :class="state.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'">
          {{ event.date }}
        </span>
      </div>

    </div>

  </div>

</div>

  </div>
</template>

<script setup lang="ts">
const state = useAppState()

function toggleTheme() {
  state.value.theme =
    state.value.theme === 'dark' ? 'light' : 'dark'
}
</script>