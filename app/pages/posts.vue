<script setup lang="ts">
const { data, status, error, refresh, createPost } = usePosts()

const posts = computed(() => data.value ?? [])

const newTitle = ref('')
const loading = ref(false)

const addPost = async () => {
  if (!newTitle.value) return

  loading.value = true

  try {
    await createPost(newTitle.value)

    newTitle.value = ''
    await refresh()
  } catch (e) {
    console.error('Failed to create post:', e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <h1>Posts</h1>

    <!-- CREATE POST -->
    <div>
      <input v-model="newTitle" placeholder="Enter title" />
      <button @click="addPost" :disabled="loading">
        {{ loading ? 'Creating...' : 'Add Post' }}
      </button>
    </div>

    <hr />

    <!-- STATES -->
    <div v-if="status === 'pending'">Loading posts...</div>

    <div v-else-if="error">
      Failed to load posts
    </div>

    <!-- LIST -->
    <ul v-else>
      <li v-for="post in posts" :key="post.id">
        {{ post.title }}
      </li>
    </ul>

    <!-- REFRESH -->
    <button @click="() => refresh()">Refresh</button>
  </div>
</template>