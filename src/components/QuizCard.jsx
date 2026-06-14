const OPTION_KEYS = ['A', 'B', 'C', 'D'];

export default function QuizCard({ question, index, selectedAnswer, onSelect }) {
  const { options, correctAnswer, explanation } = question;
  const hasAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === correctAnswer;

  return (
    <article className="card quiz-card">
      <div className="quiz-header">
        <span className="question-number">Question {index + 1}</span>
      </div>

      <h3 className="question-text">{question.question}</h3>

      <div className="options">
        {OPTION_KEYS.map((key) => {
          let optionClass = 'option';

          if (hasAnswered) {
            if (key === correctAnswer) {
              optionClass += ' correct';
            } else if (key === selectedAnswer && key !== correctAnswer) {
              optionClass += ' incorrect';
            } else {
              optionClass += ' dimmed';
            }
          } else if (selectedAnswer === key) {
            optionClass += ' selected';
          }

          return (
            <button
              key={key}
              className={optionClass}
              onClick={() => !hasAnswered && onSelect(key)}
              disabled={hasAnswered}
            >
              <span className="option-label">{key}</span>
              <span className="option-text">{options[key]}</span>
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div className={`answer-reveal ${isCorrect ? 'answer-correct' : 'answer-wrong'}`}>
          <div className="answer-header">
            <span className="answer-icon">{isCorrect ? '✅' : '❌'}</span>
            <strong>
              {isCorrect ? 'Correct!' : 'Incorrect'}
              {!isCorrect && (
                <span className="correct-answer-text">
                  {' '}
                  — Correct answer: {correctAnswer}. {options[correctAnswer]}
                </span>
              )}
            </strong>
          </div>
          <p className="explanation">
            <strong>Explanation:</strong> {explanation}
          </p>
        </div>
      )}
    </article>
  );
}
