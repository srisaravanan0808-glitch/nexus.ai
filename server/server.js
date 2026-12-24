 import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: 'Message is required',
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: message,
    });

    res.json({
      reply: response.text,
    });

  } catch (error) {
    console.error('Gemini Error:', error.message);

    res.status(500).json({
      error: error.message,
    });
  }
});

 const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Nexus AI Backend running on port ${PORT}`);
});