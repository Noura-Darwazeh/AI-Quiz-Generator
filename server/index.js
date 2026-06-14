import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50kb' }));

function getGroqClient() {
  if (!process.env.GROQ_API_KEY) {
    return null;
  }
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
}

const SYSTEM_PROMPT = `You are an expert quiz creator. Generate multiple-choice questions based ONLY on the provided text.

Rules:
- Create 5 to 10 questions (choose an appropriate number based on text length)
- Each question must have exactly 4 options labeled A, B, C, D
- Only ONE option is correct per question
- Questions must test understanding and application, NOT rote memorization
- Difficulty level: medium
- Base every question strictly on the given text — do not use outside knowledge
- Provide a short, clear explanation for why the correct answer is right

Return ONLY valid JSON in this exact format (no markdown, no extra text):
{
  "questions": [
    {
      "question": "Question text here?",
      "options": {
        "A": "First option",
        "B": "Second option",
        "C": "Third option",
        "D": "Fourth option"
      },
      "correctAnswer": "A",
      "explanation": "Brief explanation of why this answer is correct."
    }
  ]
}`;

function parseQuizResponse(content) {
  let cleaned = content.trim();

  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
  }

  const parsed = JSON.parse(cleaned);

  if (!parsed.questions || !Array.isArray(parsed.questions)) {
    throw new Error('Invalid quiz format: missing questions array');
  }

  if (parsed.questions.length < 5 || parsed.questions.length > 10) {
    throw new Error('Quiz must contain 5 to 10 questions');
  }

  for (const q of parsed.questions) {
    if (!q.question || !q.options || !q.correctAnswer || !q.explanation) {
      throw new Error('Invalid question structure');
    }

    const optionKeys = Object.keys(q.options);
    if (optionKeys.length !== 4 || !['A', 'B', 'C', 'D'].every((k) => optionKeys.includes(k))) {
      throw new Error('Each question must have exactly 4 options: A, B, C, D');
    }

    if (!['A', 'B', 'C', 'D'].includes(q.correctAnswer)) {
      throw new Error('Correct answer must be A, B, C, or D');
    }
  }

  return parsed.questions;
}

app.post('/api/generate-quiz', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length < 50) {
      return res.status(400).json({
        error: 'Please provide at least 50 characters of text to generate a quiz.',
      });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({
        error: 'Server is missing GROQ_API_KEY. Add it to your .env file.',
      });
    }

    const groq = getGroqClient();
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: `Generate a quiz from the following text:\n\n${text.trim()}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 4096,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No response received from AI model');
    }

    const questions = parseQuizResponse(content);

    res.json({ questions });
  } catch (error) {
    console.error('Quiz generation error:', error);

    if (error instanceof SyntaxError) {
      return res.status(500).json({
        error: 'Failed to parse AI response. Please try again.',
      });
    }

    res.status(500).json({
      error: error.message || 'Failed to generate quiz. Please try again.',
    });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    hasApiKey: Boolean(process.env.GROQ_API_KEY),
  });
});

const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next();
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
