# 图片资源目录

请在此目录放置以下图片：

## 必需图片

- `logo.png` - 网站 Logo（建议尺寸：120x120px）
- `hero.png` - 首页英雄图（建议尺寸：800x600px）
- `wechat-qr.png` - 微信公众号二维码（建议尺寸：300x300px）
- `favicon.ico` - 网站图标

## 文章配图

可以在此目录创建子目录来组织文章配图：

```
images/
├── logo.png
├── hero.png
├── wechat-qr.png
├── favicon.ico
└── posts/
    ├── n8n-intro/
    │   ├── screenshot1.png
    │   └── screenshot2.png
    └── workflow-design/
        └── diagram.png
```

## 使用方式

在 Markdown 文件中引用图片：

```markdown
![描述](/images/logo.png)
![文章配图](/images/posts/n8n-intro/screenshot1.png)
```

## 图片规范

- 格式：PNG、JPG、WebP
- 命名：使用英文小写和连字符
- 优化：压缩图片以提升加载速度
- 尺寸：根据实际显示需求选择合适尺寸
