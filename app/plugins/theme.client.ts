export default defineNuxtPlugin(() => {
  const state = useAppState()

  watch(
    () => state.value.theme,
    (theme) => {
      document.body.className = theme
    },
    { immediate: true }
  )
})