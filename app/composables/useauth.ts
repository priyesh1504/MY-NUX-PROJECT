export function useAuth() {
  const user = useState<string | null>('user', () => null)

  const login = (name: string) => {
    user.value = name
  }

  const logout = () => {
    user.value = null
  }

  const isLoggedIn = computed(() => !!user.value)

  return {
    user,
    login,
    logout,
    isLoggedIn
  }
}