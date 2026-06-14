# AI Quiz Generator

Turn any text into an interactive multiple-choice quiz using AI. Paste lecture notes, articles, or book sections and get 5–10 understanding-based questions powered by Groq's Llama 3.3 70B model.

## Features

- Paste any text and generate a quiz with one click
- 5–10 multiple-choice questions with 4 options (A, B, C, D)
- Interactive quiz — click an answer to reveal correctness and explanation
- Questions test understanding, not memorization
- Copy quiz to clipboard
- Download as TXT or PDF
- Dark mode toggle
- Responsive, modern UI

## Folder Structure

```
AI Quiz Generator/
├── public/
│   └── favicon.svg
├── server/
│   └── index.js          # Express API + Groq integration
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── TextInput.jsx
│   │   ├── QuizCard.jsx
│   │   └── QuizResults.jsx
│   ├── hooks/
│   │   └── useDarkMode.js
│   ├── utils/
│   │   ├── api.js        # Frontend API calls
│   │   └── export.js     # Copy & download utilities
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Prerequisites

- **Node.js** 18 or later ([download](https://nodejs.org/))
- **Groq API key** — free at [console.groq.com](https://console.groq.com/)

## Setup & Run (Step by Step)

### 1. Open the project folder

```bash
cd "AI Quiz Generator"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure your Groq API key

Copy the example env file and add your key:

```bash
copy .env.example .env
```

Edit `.env` and replace `your_groq_api_key_here` with your actual Groq API key:

```
GROQ_API_KEY=gsk_your_actual_key_here
PORT=3001
```

### 4. Start the development servers

```bash
npm run dev
```

This starts:
- **Frontend** (Vite) at http://localhost:5173
- **Backend** (Express) at http://localhost:3001

Open http://localhost:5173 in your browser.

### 5. Generate a quiz

1. Paste at least 50 characters of text into the textarea
2. Click **Generate Quiz**
3. Wait a few seconds for the AI to create questions
4. Click an option on each question to check your answer
5. Use **Copy Quiz**, **Download TXT**, or **Download PDF** to export

## Production Build

```bash
npm run build
npm start
```

The Express server serves the built frontend from `dist/` on port 3001.

## API Endpoint

| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| POST   | `/api/generate-quiz`| Generate quiz from text  |
| GET    | `/api/health`       | Server health check      |

**Request body** (`POST /api/generate-quiz`):

```json
{
  "text": "Your lecture notes or article text here..."
}
```

**Response:**

```json
{
  "questions": [
    {
      "question": "What is...?",
      "options": {
        "A": "Option 1",
        "B": "Option 2",
        "C": "Option 3",
        "D": "Option 4"
      },
      "correctAnswer": "B",
      "explanation": "Because..."
    }
  ]
}
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Server is missing GROQ_API_KEY" | Create a `.env` file with your Groq API key |
| "Please provide at least 50 characters" | Paste more text before generating |
| API errors / timeouts | Check your Groq API key and rate limits at console.groq.com |
| Port already in use | Change `PORT` in `.env` or stop the conflicting process |

## Tech Stack

- **Frontend:** React 18, Vite
- **Backend:** Express.js
- **AI:** Groq API (Llama 3.3 70B Versatile)
- **PDF Export:** jsPDF

## License

MIT
