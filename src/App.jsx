import { useState } from 'react';
import Header from './components/Header';
import TextInput from './components/TextInput';
import QuizResults from './components/QuizResults';
import { generateQuiz } from './utils/api';

export default function App() {
  const [text, setText] = useState('');
  const [questions, setQuestions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');

    try {
      const quiz = await generateQuiz(text);
      setQuestions(quiz);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuestions(null);
    setError('');
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        {!questions ? (
          <>
            <TextInput
              text={text}
              onChange={setText}
              onGenerate={handleGenerate}
              loading={loading}
              disabled={false}
            />

            {error && (
              <div className="error-banner" role="alert">
                <span>⚠️</span> {error}
              </div>
            )}

            {loading && (
              <div className="loading-card card">
                <div className="loading-animation">
                  <div className="pulse-ring" />
                  <span className="loading-emoji">🧠</span>
                </div>
                <h3>Analyzing your text...</h3>
                <p>Creating thoughtful questions that test understanding</p>
              </div>
            )}
          </>
        ) : (
          <QuizResults questions={questions} onReset={handleReset} />
        )}
      </main>

      <footer className="footer">
        <p>Powered by Groq • Llama 3.3 70B</p>
      </footer>
    </div>
  );
}
