import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

const DB_FILE = path.join(__dirname, 'db.json')

function loadDB() {
  if (fs.existsSync(DB_FILE)) {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'))
  }
  return {
    users: [],
    comments: [],
    verifiedArticles: []
  }
}

function saveDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
}

const VALID_CAPTCHA_CODES = ['n8n2024', 'auto2024', 'workflow', 'n8n']

app.post('/api/verify-captcha', (req, res) => {
  const { articleId, captchaCode } = req.body
  
  if (!articleId || !captchaCode) {
    return res.json({
      success: false,
      message: '缺少必要参数'
    })
  }
  
  if (VALID_CAPTCHA_CODES.includes(captchaCode.toLowerCase())) {
    return res.json({
      success: true,
      message: '验证成功！'
    })
  }
  
  res.json({
    success: false,
    message: '验证码错误，请关注公众号获取正确的验证码'
  })
})

app.post('/api/register', (req, res) => {
  const { email, password } = req.body
  const db = loadDB()
  
  const existingUser = db.users.find(u => u.email === email)
  if (existingUser) {
    return res.json({
      success: false,
      message: '该邮箱已被注册'
    })
  }
  
  db.users.push({
    id: Date.now().toString(),
    email,
    password,
    createdAt: new Date().toISOString()
  })
  
  saveDB(db)
  
  res.json({
    success: true,
    message: '注册成功'
  })
})

app.post('/api/login', (req, res) => {
  const { email, password } = req.body
  const db = loadDB()
  
  const user = db.users.find(u => u.email === email && u.password === password)
  
  if (user) {
    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64')
    res.json({
      success: true,
      token,
      user: { email: user.email }
    })
  } else {
    res.json({
      success: false,
      message: '邮箱或密码错误'
    })
  }
})

app.get('/api/comments', (req, res) => {
  const { articleId } = req.query
  const db = loadDB()
  
  const comments = db.comments
    .filter(c => c.articleId === articleId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  
  res.json({
    success: true,
    comments
  })
})

app.post('/api/comments', (req, res) => {
  const { articleId, content, author } = req.body
  const db = loadDB()
  
  if (!articleId || !content || !author) {
    return res.json({
      success: false,
      message: '缺少必要参数'
    })
  }
  
  const comment = {
    id: Date.now().toString(),
    articleId,
    content,
    author,
    likes: 0,
    createdAt: new Date().toISOString()
  }
  
  db.comments.push(comment)
  saveDB(db)
  
  res.json({
    success: true,
    comment
  })
})

app.post('/api/comments/:id/like', (req, res) => {
  const { id } = req.params
  const db = loadDB()
  
  const comment = db.comments.find(c => c.id === id)
  
  if (comment) {
    comment.likes = (comment.likes || 0) + 1
    saveDB(db)
    
    res.json({
      success: true,
      likes: comment.likes
    })
  } else {
    res.json({
      success: false,
      message: '评论不存在'
    })
  }
})

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
})
