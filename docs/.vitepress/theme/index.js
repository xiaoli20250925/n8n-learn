import DefaultTheme from 'vitepress/theme'
import './custom.css'
import Layout from './Layout.vue'
import ArticleContent from '../components/ArticleContent.vue'
import LoginModal from '../components/LoginModal.vue'
import CommentSection from '../components/CommentSection.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ArticleContent', ArticleContent)
    app.component('LoginModal', LoginModal)
    app.component('CommentSection', CommentSection)
  }
}
