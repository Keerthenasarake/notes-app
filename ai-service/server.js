import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

import connectDB from "./config/db.js";
import Note from "./models/Note.js";
import authMiddleware from "./middleware/authMiddleware.js";

dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Gemini AI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    service: "AI Service",
  });
});

// Simple AI Chat
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
    });

    res.json({
      success: true,
      reply: response.text,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

// RAG Endpoint
app.post("/ask", authMiddleware, async (req, res) => {
  try {
    const { question } = req.body;

    const notes = await Note.find({
      userId: req.user.id,
    });

    if (notes.length === 0) {
      return res.json({
        success: true,
        answer: "You don't have any notes yet.",
      });
    }

    const notesContext = notes
      .map((note) => `Title: ${note.title}\nContent: ${note.content}`)
      .join("\n\n");

    const prompt = `
You are an AI assistant for a notes application.

Answer ONLY using the notes provided below.

If the answer is not present in the notes, reply:
"I couldn't find that information in your notes."

USER NOTES:

${notesContext}

QUESTION:

${question}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      success: true,
      answer: response.text,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => {
  console.log(`AI Service running on port ${PORT}`);
});
