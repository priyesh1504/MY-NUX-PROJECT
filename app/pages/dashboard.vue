<script setup lang="ts">
definePageMeta({
  middleware: ['auth']
})

const { user, logout } = useAuth()

const router = useRouter()

function handleLogout() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div style="text-align:center; margin-top:100px;">
    <h1>Dashboard</h1>

    <p>Welcome, {{ user }}</p>

    <button @click="handleLogout">
      Logout
    </button>
  </div>
</template>