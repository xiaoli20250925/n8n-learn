<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <div v-if="showLoginPrompt" class="login-prompt">
        <p>👋 欢迎！登录后可以发表评论和获取完整内容</p>
        <button @click="openLoginModal" class="btn btn-primary">立即登录</button>
      </div>
    </template>
    
    <template #doc-after>
      <CommentSection v-if="isArticlePage" />
    </template>
  </DefaultTheme.Layout>
  
  <LoginModal v-if="showLoginModal" @close="closeLoginModal" />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import LoginModal from '../components/LoginModal.vue'
import CommentSection from '../components/CommentSection.vue'
import { useAuth } from '../composables/useAuth'

const route = useRoute()
const { isLoggedIn } = useAuth()
const showLoginModal = ref(false)

const isArticlePage = computed(() => {
  return route.path.startsWith('/posts/')
})

const showLoginPrompt = computed(() => {
  return isArticlePage.value && !isLoggedIn.value
})

const openLoginModal = () => {
  showLoginModal.value = true
}

const closeLoginModal = () => {
  showLoginModal.value = false
}
</script>

<style scoped>
.login-prompt {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  text-align: center;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.login-prompt p {
  margin: 0 0 1rem 0;
  font-size: 1.125rem;
}
</style>
