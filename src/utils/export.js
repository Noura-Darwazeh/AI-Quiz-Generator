import { jsPDF } from 'jspdf';
import { formatQuizAsText } from './api';

export async function copyQuizToClipboard(questions) {
  const text = formatQuizAsText(questions);
  await navigator.clipboard.writeText(text);
}

export function downloadQuizAsText(questions) {
  const text = formatQuizAsText(questions);
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'quiz.txt';
  link.click();
  URL.revokeObjectURL(url);
}

export function downloadQuizAsPDF(questions) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;
  let y = 20;

  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('AI Quiz Generator', margin, y);
  y += 12;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated on ${new Date().toLocaleDateString()}`, margin, y);
  y += 15;

  questions.forEach((q, index) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    const questionLines = doc.splitTextToSize(
      `Q${index + 1}: ${q.question}`,
      maxWidth
    );
    doc.text(questionLines, margin, y);
    y += questionLines.length * 6 + 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);

    Object.entries(q.options).forEach(([key, value]) => {
      const optionLines = doc.splitTextToSize(`   ${key}. ${value}`, maxWidth);
      doc.text(optionLines, margin, y);
      y += optionLines.length * 5 + 2;
    });

    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 128, 0);
    const answerText = `Correct: ${q.correctAnswer}. ${q.options[q.correctAnswer]}`;
    const answerLines = doc.splitTextToSize(answerText, maxWidth);
    doc.text(answerLines, margin, y);
    y += answerLines.length * 5 + 2;

    doc.setTextColor(80, 80, 80);
    doc.setFont('helvetica', 'normal');
    const explanationLines = doc.splitTextToSize(
      `Explanation: ${q.explanation}`,
      maxWidth
    );
    doc.text(explanationLines, margin, y);
    y += explanationLines.length * 5 + 12;

    doc.setTextColor(0, 0, 0);
  });

  doc.save('quiz.pdf');
}
