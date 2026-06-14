import { useState } from 'react';
import QuizCard from './QuizCard';
import {
  copyQuizToClipboard,
  downloadQuizAsText,
  downloadQuizAsPDF,
} from '../utils/export';

export default function QuizResults({ questions, onReset }) {
  const [answers, setAnswers] = useState({});
  const [copyStatus, setCopyStatus] = useState('');

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q, i) => answers[i] === q.correctAnswer
  ).length;

  const handleSelect = (questionIndex, option) => {
    if (answers[questionIndex] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionIndex]: option }));
  };

  const handleCopy = async () => {
    try {
      await copyQuizToClipboard(questions);
      setCopyStatus('Copied!');
      setTimeout(() => setCopyStatus(''), 2000);
    } catch {
      setCopyStatus('Failed to copy');
      setTimeout(() => setCopyStatus(''), 2000);
    }
  };

  return (
    <section className="results-section">
      <div className="results-header card">
        <div>
          <h2>Your Quiz</h2>
          <p className="section-desc">
            {questions.length} questions generated • Click an option to check your answer
          </p>
          {answeredCount > 0 && (
            <p className="score">
              Score: {correctCount}/{answeredCount} correct
              {answeredCount === questions.length && (
                <span className="score-percent">
                  {' '}
                  ({Math.round((correctCount / questions.length) * 100)}%)
                </span>
              )}
            </p>
          )}
        </div>

        <div className="action-buttons">
          <button className="btn btn-secondary" onClick={handleCopy}>
            {copyStatus || '📋 Copy Quiz'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => downloadQuizAsText(questions)}
          >
            📄 Download TXT
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => downloadQuizAsPDF(questions)}
          >
            📑 Download PDF
          </button>
          <button className="btn btn-outline" onClick={onReset}>
            ↩ New Quiz
          </button>
        </div>
      </div>

      <div className="quiz-list">
        {questions.map((q, index) => (
          <QuizCard
            key={index}
            question={q}
            index={index}
            selectedAnswer={answers[index] ?? null}
            onSelect={(option) => handleSelect(index, option)}
          />
        ))}
      </div>
    </section>
  );
}
