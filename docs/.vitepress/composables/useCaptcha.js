import { ref } from 'vue'

const verifiedArticles = ref(new Set())

if (typeof window !== 'undefined') {
  const saved = localStorage.getItem('verifiedArticles')
  if (saved) {
    verifiedArticles.value = new Set(JSON.parse(saved))
  }
}

export function useCaptcha() {
  const verifyCaptcha = async (articleId, captchaCode) => {
    try {
      const response = await fetch('/api/verify-captcha', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          articleId,
          captchaCode
        })
      })
      
      const result = await response.json()
      
      if (result.success) {
        verifiedArticles.value.add(articleId)
        
        if (typeof window !== 'undefined') {
          localStorage.setItem('verifiedArticles', JSON.stringify([...verifiedArticles.value]))
        }
        
        return { success: true }
      } else {
        return { success: false, message: result.message || '验证码错误' }
      }
    } catch (error) {
      console.error('验证码验证失败:', error)
      return { success: false, message: '验证失败，请稍后重试' }
    }
  }
  
  const isArticleVerified = (articleId) => {
    return verifiedArticles.value.has(articleId)
  }
  
  return {
    verifyCaptcha,
    isArticleVerified,
    verifiedArticles
  }
}
