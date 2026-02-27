// FILE: src/stores/auth.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('tb-user')) || null)

  function getAccounts() {
    return JSON.parse(localStorage.getItem('tb-accounts') || '[]')
  }
  function saveAccount(account) {
    const accounts = getAccounts()
    if (!accounts.find(a => a.email === account.email)) {
      accounts.push(account)
      localStorage.setItem('tb-accounts', JSON.stringify(accounts))
    }
  }

  const isAuthenticated = computed(() => !!user.value)
  const userName        = computed(() => user.value?.name || '')
  const userInitials    = computed(() => user.value?.initials || '?')

  function tryLogin(email, password) {
    const normalised = email.trim().toLowerCase()
    if (normalised === 'demo@taskbuddy.com' && password === 'Demo1234!') {
      const userData = { name: 'Demo User', email: normalised, initials: 'DU', role: 'Member' }
      user.value = userData
      localStorage.setItem('tb-user', JSON.stringify(userData))
      return { success: true }
    }
    const accounts = getAccounts()
    const match = accounts.find(a => a.email === normalised && a.password === password)
    if (match) {
      const userData = { name: match.name, email: match.email, initials: match.initials, role: 'Member' }
      user.value = userData
      localStorage.setItem('tb-user', JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, message: 'Incorrect email or password. Please try again.' }
  }

  function register(userData) {
    saveAccount(userData)
    const sessionUser = { name: userData.name, email: userData.email, initials: userData.initials, role: 'Member' }
    user.value = sessionUser
    localStorage.setItem('tb-user', JSON.stringify(sessionUser))
  }

  function logout() {
    user.value = null
    localStorage.removeItem('tb-user')
  }

  return { user, isAuthenticated, userName, userInitials, tryLogin, register, logout }
})
