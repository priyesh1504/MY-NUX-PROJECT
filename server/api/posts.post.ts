export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  return {
    success: true,
    message: 'Post created successfully',
    post: {
      id: Math.floor(Math.random() * 1000),
      title: body.title,
    },
  }
})