<script setup lang="ts">
const { $greet } = useNuxtApp()

const msg = $greet('World')

// fetch posts from API
const { data: posts, pending, error } = await useFetch('/api/posts')
</script>

<template>
  <div class="page">

    <main class="container">

      <div class="card fade-in text-center">

        <h1 class="title">
          {{ msg }} 👋
        </h1>

        <p class="subtitle">
          Latest Posts
        </p>

        <!-- Loading -->
        <p v-if="pending">Loading posts...</p>

        <!-- Error -->
        <p v-else-if="error">Something went wrong 😢</p>

        <!-- Posts -->
        <div v-else class="posts">
          <div v-for="post in posts" :key="post.id" class="post-card">

            <h3>{{ post.title }}</h3>

          </div>
        </div>

      </div>

    </main>

  </div>
</template>