<template>
  <div class="comment-section">
    <h2>💬 评论区</h2>
    
    <div v-if="!isLoggedIn" class="login-required">
      <p>登录后即可发表评论</p>
      <button @click="$emit('openLogin')" class="btn btn-primary">立即登录</button>
    </div>
    
    <div v-else class="comment-form">
      <h3>发表评论</h3>
      <textarea
        v-model="commentText"
        placeholder="分享你的想法..."
        rows="4"
        class="comment-input"
      ></textarea>
      <div class="comment-actions">
        <button 
          @click="submitComment"
          :disabled="!commentText.trim() || isSubmitting"
          class="btn btn-primary"
        >
          <span v-if="isSubmitting" class="loading"></span>
          <span v-else>发表评论</span>
        </button>
      </div>
      <p v-if="submitError" class="error-message">{{ submitError }}</p>
    </div>
    
    <div class="comments-list">
      <h3>全部评论 ({{ comments.length }})</h3>
      
      <div v-if="isLoadingComments" class="loading-container">
        <div class="loading"></div>
        <p>加载中...</p>
      </div>
      
      <div v-else-if="comments.length === 0" class="no-comments">
        <p>还没有评论，快来抢沙发吧！</p>
      </div>
      
      <div v-else>
        <div 
          v-for="comment in comments" 
          :key="comment.id"
          class="comment-item"
        >
          <div class="comment-header">
            <div class="comment-author">
              <div class="avatar">
                {{ comment.author.charAt(0).toUpperCase() }}
              </div>
              <span class="author-name">{{ comment.author }}</span>
            </div>
            <span class="comment-time">{{ formatTime(comment.createdAt) }}</span>
          </div>
          <div class="comment-content">
            {{ comment.content }}
          </div>
          <div class="comment-actions">
            <button 
              @click="likeComment(comment.id)"
              class="action-btn"
              :class="{ active: comment.liked }"
            >
              👍 {{ comment.likes || 0 }}
            </button>
            <button class="action-btn">💬 回复</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vitepress'
import { useAuth } from '../composables/useAuth'

const route = useRoute()
const { isLoggedIn, user } = useAuth()

const commentText = ref('')
const comments = ref([])
const isSubmitting = ref(false)
const isLoadingComments = ref(true)
const submitError = ref('')

const articleId = computed(() => route.path)

const loadComments = async () => {
  isLoadingComments.value = true
  try {
    const response = await fetch(`/api/comments?articleId=${encodeURIComponent(articleId.value)}`)
    const result = await response.json()
    
    if (result.success) {
      comments.value = result.comments || []
    }
  } catch (error) {
    console.error('加载评论失败:', error)
  } finally {
    isLoadingComments.value = false
  }
}

const submitComment = async () => {
  if (!commentText.value.trim()) return
  
  isSubmitting.value = true
  submitError.value = ''
  
  try {
    const response = await fetch('/api/comments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        articleId: articleId.value,
        content: commentText.value,
        author: user.value.email
      })
    })
    
    const result = await response.json()
    
    if (result.success) {
      commentText.value = ''
      await loadComments()
    } else {
      submitError.value = result.message || '评论发表失败'
    }
  } catch (error) {
    console.error('发表评论失败:', error)
    submitError.value = '网络错误，请稍后重试'
  } finally {
    isSubmitting.value = false
  }
}

const likeComment = async (commentId) => {
  try {
    const response = await fetch(`/api/comments/${commentId}/like`, {
      method: 'POST'
    })
    
    const result = await response.json()
    
    if (result.success) {
      await loadComments()
    }
  } catch (error) {
    console.error('点赞失败:', error)
  }
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now - date
  
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  
  return date.toLocaleDateString('zh-CN')
}

onMounted(() => {
  loadComments()
})
</script>

<style scoped>
.comment-section {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 2px solid var(--vp-c-divider);
}

.comment-section h2 {
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  color: var(--vp-c-text-1);
}

.comment-section h3 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: var(--vp-c-text-1);
}

.login-required {
  background: var(--vp-c-bg-soft);
  padding: 2rem;
  border-radius: 0.75rem;
  text-align: center;
}

.login-required p {
  margin: 0 0 1rem 0;
  color: var(--vp-c-text-2);
}

.comment-form {
  background: var(--vp-c-bg-soft);
  padding: 1.5rem;
  border-radius: 0.75rem;
  margin-bottom: 2rem;
}

.comment-input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid var(--vp-c-divider);
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  transition: border-color 0.3s;
}

.comment-input:focus {
  outline: none;
  border-color: var(--vp-c-brand);
}

.comment-actions {
  margin-top: 1rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}

.comments-list {
  margin-top: 2rem;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  color: var(--vp-c-text-2);
}

.no-comments {
  text-align: center;
  padding: 2rem;
  color: var(--vp-c-text-2);
}

.comment-item {
  background: var(--vp-c-bg-soft);
  padding: 1.5rem;
  border-radius: 0.75rem;
  margin-bottom: 1rem;
  transition: transform 0.2s;
}

.comment-item:hover {
  transform: translateX(4px);
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.comment-author {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.avatar {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1rem;
}

.author-name {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.comment-time {
  color: var(--vp-c-text-3);
  font-size: 0.875rem;
}

.comment-content {
  color: var(--vp-c-text-1);
  line-height: 1.6;
  margin-bottom: 0.75rem;
}

.comment-item .comment-actions {
  margin-top: 0.75rem;
  justify-content: flex-start;
}

.action-btn {
  background: none;
  border: 1px solid var(--vp-c-divider);
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  cursor: pointer;
  color: var(--vp-c-text-2);
  transition: all 0.2s;
}

.action-btn:hover {
  background: var(--vp-c-bg-mute);
  color: var(--vp-c-text-1);
}

.action-btn.active {
  background: var(--vp-c-brand);
  color: white;
  border-color: var(--vp-c-brand);
}

.error-message {
  color: #ef4444;
  margin-top: 0.75rem;
  font-size: 0.875rem;
}
</style>
