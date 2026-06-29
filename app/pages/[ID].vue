<template>
  <h1>Post #{{ route.params.id }}</h1>
</template>

<script setup lang="ts">
const route = useRoute()

useHead({
  title: `Post ${route.params.id}`
})
</script>