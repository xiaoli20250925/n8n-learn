import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'n8n 学习教程',
  description: '深入学习 n8n 自动化工作流，从入门到精通',
  lang: 'zh-CN',
  
  ignoreDeadLinks: true,
  
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
  ],

  vite: {
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:3001',
          changeOrigin: true
        }
      }
    }
  },

  themeConfig: {
    logo: '/images/logo.png',
    
    nav: [
      { text: '首页', link: '/' },
      { text: '教程', link: '/posts/' },
      { text: '关于', link: '/about' },
    ],

    sidebar: {
      '/posts/': [
        {
          text: 'n8n 入门',
          items: [
            { text: 'n8n 介绍', link: '/posts/n8n-intro' },
            { text: '快速开始', link: '/posts/quick-start' },
          ]
        },
        {
          text: 'n8n 进阶',
          items: [
            { text: '工作流设计', link: '/posts/workflow-design' },
            { text: '高级技巧', link: '/posts/advanced-tips' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/xiaoli20250925/n8n-learn' }
    ],

    footer: {
      message: '基于 VitePress 构建',
      copyright: 'Copyright © 2024'
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换'
                }
              }
            }
          }
        }
      }
    }
  },

  markdown: {
    lineNumbers: true,
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    }
  }
})
