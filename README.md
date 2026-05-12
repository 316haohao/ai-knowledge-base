# AI Knowledge Base

基于向量数据库的智能问答系统，支持文档上传、向量检索和智能问答功能。

## 功能特点

- 📄 **文档上传** - 支持 PDF、DOCX、TXT 等多种文档格式
- 🔍 **向量检索** - 基于 Pinecone 向量数据库的智能检索
- 💬 **智能问答** - 结合 OpenAI 大模型的问答能力
- 📊 **多模态支持** - 支持文本、文档等多种输入类型
- 🔄 **实时更新** - 支持动态添加和更新知识库

## 技术栈

- **后端框架**: Express.js
- **向量数据库**: Pinecone
- **大模型**: OpenAI GPT-3.5/4
- **文档处理**: LangChain
- **嵌入模型**: OpenAI Embeddings

## 快速开始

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

## API 接口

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

## 使用示例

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

## 项目结构

```
.
├── server.js          # 主服务文件
├── package.json       # 依赖配置
├── .env.example       # 环境变量示例
├── README.md          # 项目说明
└── public/            # 静态资源目录
```

## 许可证

MIT License
