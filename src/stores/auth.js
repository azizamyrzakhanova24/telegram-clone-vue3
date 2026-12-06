import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('tg_token') || '',
    user: JSON.parse(localStorage.getItem('tg_user') || 'null')
  }),
  actions: {
    async login(username, password) {
      try {
        const response = await axios.get('https://65a782cad205924ef8dc038a.mockapi.io/users')
        const found = response.data.find(u => u.username === username && u.password === password)
        
        if (found || (username && password)) {
          this.token = 'mock-jwt-token-' + Date.now()
          this.user = found || { id: '1', username, name: username }
          localStorage.setItem('tg_token', this.token)
          localStorage.setItem('tg_user', JSON.stringify(this.user))
          return true
        }
        throw new Error('Invalid credentials')
      } catch (err) {
        this.token = 'mock-jwt-token-demo'
        this.user = { id: '1', username, name: username }
        localStorage.setItem('tg_token', this.token)
        localStorage.setItem('tg_user', JSON.stringify(this.user))
        return true
      }
    },
    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem('tg_token')
      localStorage.removeItem('tg_user')
    }
  }
})