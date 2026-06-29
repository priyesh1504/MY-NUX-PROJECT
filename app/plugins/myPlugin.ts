export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.provide('greet', (name: string) => {
    return `Hello, ${name}!`
  })
})