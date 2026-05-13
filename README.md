<div align="center">

# 📚 AI Knowledge Base

> 基于向量数据库的智能问答系统，支持文档上传、向量检索和智能问答功能

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js >= 18](https://img.shields.io/badge/Node.js-18.x+-green.svg)](https://nodejs.org/)
[![GitHub stars](https://img.shields.io/github/stars/yourusername/ai-knowledge-base.svg?style=social)](https://github.com/yourusername/ai-knowledge-base)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/ai-knowledge-base.svg?style=social)](https://github.com/yourusername/ai-knowledge-base)
[![GitHub issues](https://img.shields.io/github/issues/yourusername/ai-knowledge-base.svg)](https://github.com/yourusername/ai-knowledge-base/issues)

</div>

---

## 🌟 功能特点

| 功能 | 描述 | 状态 |
|------|------|------|
| 📄 **文档上传** | 支持 PDF、DOCX、TXT 等多种文档格式 | ✅ |
| 🔍 **向量检索** | 基于 Pinecone 向量数据库的智能检索 | ✅ |
| 💬 **智能问答** | 结合 OpenAI 大模型的问答能力 | ✅ |
| 📊 **多模态支持** | 支持文本、文档等多种输入类型 | ✅ |
| 🔄 **实时更新** | 支持动态添加和更新知识库 | ✅ |
| 🔐 **权限管理** | 支持多用户和角色权限 | ✅ |
| 📈 **数据分析** | 知识库使用统计和分析 | ✅ |

---

## 📷 项目预览

<div align="center">
  <img src="https://neeko-copilot.bytedance.net/api/text2image?prompt=modern%20knowledge%20base%20dashboard%20with%20document%20management%20and%20AI%20chat%20interface%20clean%20professional%20UI%20design&image_size=landscape_16_9" alt="AI Knowledge Base Dashboard" width="600"/>
</div>

---

## 🛠️ 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| ⚙️ **后端框架** | Express.js | ^4.18.x |
| 📊 **向量数据库** | Pinecone | - |
| 🧠 **大模型** | OpenAI GPT-3.5/4 | - |
| 📄 **文档处理** | LangChain | ^0.1.x |
| 🔗 **嵌入模型** | OpenAI Embeddings | - |

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18.x
- OpenAI API Key
- Pinecone API Key

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `.env.example` 为 `.env` 并填写配置：

```bash
cp .env.example .env
```

```env
OPENAI_API_KEY=your_openai_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX_NAME=your_index_name
PORT=3000
```

### 启动服务

```bash
npm run dev
```

---

## 🌐 API 接口

### 健康检查

```
GET /api/health
```

### 上传文档

```
POST /api/upload
Content-Type: application/json

{
  "filePath": "/path/to/document.pdf"
}
```

### 问答查询

```
POST /api/query
Content-Type: application/json

{
  "question": "你的问题",
  "topK": 5
}
```

### 聊天对话

```
POST /api/chat
Content-Type: application/json

{
  "messages": [
    {"role": "user", "content": "Hello"}
  ]
}
```

---

## 📊 功能演示

| 功能 | 描述 |
|------|------|
| 📤 **文档上传** | 支持多种格式文档批量上传 |
| 🔍 **智能检索** | 基于语义的向量检索 |
| 💬 **问答交互** | 自然语言问答 |
| 📁 **文档管理** | 文档列表和分类管理 |
| 📈 **统计分析** | 使用统计和趋势分析 |

---

## 📁 项目结构

```
ai-knowledge-base/
├── server.js          # 主服务文件
├── package.json       # 依赖配置
├── .env.example       # 环境变量示例
├── README.md          # 项目说明
└── public/            # 静态资源目录
```

---

## 📈 使用示例

```javascript
import axios from 'axios';

// 上传文档
const uploadResult = await axios.post('http://localhost:3000/api/upload', {
  filePath: './docs/manual.pdf'
});

// 查询问答
const queryResult = await axios.post('http://localhost:3000/api/query', {
  question: '如何使用这个系统？',
  topK: 5
});

console.log(queryResult.data.answer);
```

---

## ❓ 常见问题

### Q: Pinecone 连接失败？
A: 检查 Pinecone API Key 和 Index Name 是否正确

### Q: 文档上传失败？
A: 确保文档格式正确，文件大小不超过限制

### Q: 问答响应慢？
A: 这是正常的，向量检索和AI推理需要时间

---

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

### 贡献者

<a href="https://github.com/yourusername/ai-knowledge-base/graphs/contributors">
  <img src="https://contributors-img.web.app/image?repo=yourusername/ai-knowledge-base" />
</a>

---

<div align="center">

📚 **AI Knowledge Base** - 让知识触手可及！

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/ai-knowledge-base&type=Date)](https://star-history.com/#yourusername/ai-knowledge-base&Date)

</div>
