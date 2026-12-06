<template>
  <div class="login-container">
    <a-card title="Telegram Clone Login (MockAPI Auth)" class="login-card">
      <a-form @submit.prevent="handleLogin" layout="vertical">
        <a-form-item label="Username">
          <a-input v-model:value="username" placeholder="Enter username" />
        </a-form-item>
        <a-form-item label="Password">
          <a-input-password v-model:value="password" placeholder="Enter password" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" block :loading="loading">Log In</a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { message } from 'ant-design-vue'

const username = ref('')
const password = ref('')
const loading = ref(false)
const router = useRouter()
const authStore = useAuthStore()

const handleLogin = async () => {
  if (!username.value || !password.value) {
    message.error('Please enter username and password')
    return
  }
  loading.value = true
  try {
    await authStore.login(username.value, password.value)
    message.success('Logged in successfully!')
    router.push({ name: 'chat' })
  } catch (err) {
    message.error('Login failed')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f0f2f5;
}
.login-card {
  width: 400px;
}
</style>