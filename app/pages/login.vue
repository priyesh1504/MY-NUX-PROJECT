<script setup lang="ts">
const name = ref('')

const { login, isLoggedIn } = useAuth()

const router = useRouter()

function handleLogin() {
  if (!name.value) return

  login(name.value)

  router.push('/dashboard')
}

// if already logged in → redirect
if (isLoggedIn.value) {
  await navigateTo('/dashboard')
}
</script>

<template>
  <div style="text-align:center; margin-top:100px;">
    <h1>Login Page</h1>

    <input
      v-model="name"
      placeholder="Enter your name"
      style="padding:10px; margin:10px;"
    />

    <br />

    <button @click="handleLogin">
      Login
    </button>
  </div>
</template>