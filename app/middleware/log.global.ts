export default defineNuxtRouteMiddleware((to, from) => {
  console.log(`Navigating from ${from.path} → ${to.path}`)
})