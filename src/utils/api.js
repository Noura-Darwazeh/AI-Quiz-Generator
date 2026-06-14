export async function generateQuiz(text) {
  const response = await fetch('/api/generate-quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to generate quiz');
  }

  return data.questions;
}

export function formatQuizAsText(questions) {
  return questions
    .map((q, index) => {
      const options = Object.entries(q.options)
        .map(([key, value]) => `   ${key}. ${value}`)
        .join('\n');

      return [
        `Question ${index + 1}: ${q.question}`,
        options,
        `Correct Answer: ${q.correctAnswer}. ${q.options[q.correctAnswer]}`,
        `Explanation: ${q.explanation}`,
      ].join('\n');
    })
    .join('\n\n' + '─'.repeat(50) + '\n\n');
}
