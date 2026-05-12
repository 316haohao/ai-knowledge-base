import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { OpenAI } from 'openai';
import { Pinecone } from '@pinecone-database/pinecone';
import { PDFLoader } from 'langchain/document_loaders/fs/pdf';
import { DocxLoader } from 'langchain/document_loaders/fs/docx';
import { TextLoader } from 'langchain/document_loaders/fs/text';
import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import { OpenAIEmbeddings } from 'langchain/embeddings/openai';
import { PineconeStore } from 'langchain/vectorstores/pinecone';
import { RetrievalQAChain } from 'langchain/chains';
import { ChatOpenAI } from 'langchain/chat_models/openai';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const embeddings = new OpenAIEmbeddings({ openAIApiKey: process.env.OPENAI_API_KEY });

const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});

async function getVectorStore() {
  const index = pinecone.Index(process.env.PINECONE_INDEX_NAME);
  return await PineconeStore.fromExistingIndex(embeddings, { pineconeIndex: index });
}

app.post('/api/upload', async (req, res) => {
  try {
    const { filePath } = req.body;
    let loader;
    
    if (filePath.endsWith('.pdf')) {
      loader = new PDFLoader(filePath);
    } else if (filePath.endsWith('.docx')) {
      loader = new DocxLoader(filePath);
    } else if (filePath.endsWith('.txt')) {
      loader = new TextLoader(filePath);
    } else {
      return res.status(400).json({ error: 'Unsupported file type' });
    }

    const docs = await loader.load();
    const splitDocs = await textSplitter.splitDocuments(docs);
    
    const index = pinecone.Index(process.env.PINECONE_INDEX_NAME);
    await PineconeStore.fromDocuments(splitDocs, embeddings, { pineconeIndex: index });

    res.json({ success: true, message: 'Document uploaded and indexed successfully', count: splitDocs.length });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/query', async (req, res) => {
  try {
    const { question, topK = 5 } = req.body;
    
    const vectorStore = await getVectorStore();
    const model = new ChatOpenAI({ 
      modelName: 'gpt-3.5-turbo', 
      temperature: 0 
    });

    const chain = RetrievalQAChain.fromLLM(model, vectorStore.asRetriever(topK));
    const result = await chain.call({ query: question });

    res.json({ 
      success: true, 
      answer: result.text,
      sources: result.sourceDocuments?.map(doc => doc.metadata.source) || []
    });
  } catch (error) {
    console.error('Query error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages,
      temperature: 0.7,
    });

    res.json({ 
      success: true, 
      reply: response.choices[0].message.content 
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;