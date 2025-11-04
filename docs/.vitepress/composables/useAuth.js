import { ref, computed } from 'vue'

const user = ref(null)
const token = ref(null)

if (typeof window !== 'undefined') {
  const savedUser = localStorage.getItem('user')
  const savedToken = localStorage.getItem('token')
  
  if (savedUser && savedToken) {
    user.value = JSON.parse(savedUser)
    token.value = savedToken
  }
}

export function useAuth() {
  const isLoggedIn = computed(() => !!user.value)
  
  const login = (email, userToken) => {
    user.value = { email }
    token.value = userToken
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify({ email }))
      localStorage.setItem('token', userToken)
    }
  }
  
  const logout = () => {
    user.value = null
    token.value = null
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    }
  }
  
  return {
    user,
    token,
    isLoggedIn,
    login,
    logout
  }
}
