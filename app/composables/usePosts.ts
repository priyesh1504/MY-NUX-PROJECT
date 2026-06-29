export const usePosts = () => {
  // GET POSTS (reactive)
  const { data, status, error, refresh } = useAsyncData('posts', () =>
    $fetch('/api/posts')
  )

  // CREATE POST
  const createPost = async (title: string) => {
    return await $fetch('/api/posts', {
      method: 'POST',
      body: { title }
    })
  }

return {
  data,
  status,
  error,
  refresh,
  createPost
  }
}