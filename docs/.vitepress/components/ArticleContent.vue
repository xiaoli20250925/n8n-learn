<template>
  <div class="article-content">
    <div class="free-content">
      <slot name="free" />
    </div>
    
    <div v-if="!isVerified" class="captcha-prompt">
      <h3>🔒 查看完整内容</h3>
      <p>关注我的微信公众号 <strong>{{ wechatPublicAccount }}</strong></p>
      <p>回复 <strong>"{{ captchaKeyword }}"</strong> 获取验证码</p>
      
      <div class="captcha-input-group">
        <input 
          v-model="captchaInput"
          type="text"
          placeholder="请输入验证码"
          class="input-field"
          @keyup.enter="submitCaptcha"
        />
        <button 
          @click="submitCaptcha" 
          :disabled="isSubmitting"
          class="btn btn-primary"
        >
          <span v-if="isSubmitting" class="loading"></span>
          <span v-else>验证</span>
        </button>
      </div>
      
      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
      
      <div class="qr-code-hint">
        <p>扫描二维码关注公众号</p>
        <img v-if="qrCodeUrl" :src="qrCodeUrl" alt="公众号二维码" />
      </div>
    </div>
    
    <div v-else class="premium-content">
      <slot name="premium" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vitepress'
import { useCaptcha } from '../composables/useCaptcha'

const props = defineProps({
  wechatPublicAccount: {
    type: String,
    default: 'n8n学习'
  },
  captchaKeyword: {
    type: String,
    default: 'n8n'
  },
  qrCodeUrl: {
    type: String,
    default: '/placeholder.svg'
  }
})

const route = useRoute()
const { verifyCaptcha, isArticleVerified } = useCaptcha()

const captchaInput = ref('')
const isSubmitting = ref(false)
const errorMessage = ref('')

const articleId = computed(() => {
  return route.path
})

const isVerified = computed(() => {
  return isArticleVerified(articleId.value)
})

const submitCaptcha = async () => {
  if (!captchaInput.value.trim()) {
    errorMessage.value = '请输入验证码'
    return
  }
  
  isSubmitting.value = true
  errorMessage.value = ''
  
  const result = await verifyCaptcha(articleId.value, captchaInput.value)
  
  isSubmitting.value = false
  
  if (result.success) {
    captchaInput.value = ''
  } else {
    errorMessage.value = result.message
  }
}
</script>

<style scoped>
.article-content {
  margin: 2rem 0;
}

.free-content {
  margin-bottom: 2rem;
}

.captcha-prompt {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  margin: 2rem 0;
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

.captcha-prompt h3 {
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  color: white;
}

.captcha-prompt p {
  margin: 0.5rem 0;
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.95);
}

.captcha-prompt strong {
  font-weight: 700;
  color: #fbbf24;
}

.captcha-input-group {
  display: flex;
  gap: 0.75rem;
  margin: 1.5rem auto;
  max-width: 400px;
}

.captcha-input-group .input-field {
  flex: 1;
  background: rgba(255, 255, 255, 0.95);
  border: 2px solid transparent;
  color: #1a1a1a;
}

.captcha-input-group .input-field:focus {
  border-color: #fbbf24;
}

.captcha-input-group .btn {
  white-space: nowrap;
  min-width: 100px;
}

.error-message {
  color: #fca5a5;
  margin-top: 1rem;
  font-weight: 600;
}

.qr-code-hint {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.qr-code-hint p {
  margin-bottom: 1rem;
}

.qr-code-hint img {
  max-width: 200px;
  border-radius: 0.5rem;
  background: white;
  padding: 0.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.premium-content {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
