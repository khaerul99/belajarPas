import { questions, subjects, type Subject } from "@/data/quizData";

export type QuizAnswers = Record<string, string>;
export type SubjectScore = { correct: number; total: number; score: number };
export type QuizResult = {
  score: number;
  correctCount: number;
  total: number;
  bySubject: Record<Subject, SubjectScore>;
};

export function scoreQuiz(answers: QuizAnswers): QuizResult | null {
  if (questions.some((question) => !answers[question.id])) return null;

  const bySubject = Object.fromEntries(
    subjects.map((subject) => [subject, { correct: 0, total: 0, score: 0 }]),
  ) as Record<Subject, SubjectScore>;

  let correctCount = 0;
  for (const question of questions) {
    const selected = question.options.find((option) => option.id === answers[question.id]);
    if (!selected) return null;
    bySubject[question.subject].total += 1;
    if (selected.isCorrect) {
      bySubject[question.subject].correct += 1;
      correctCount += 1;
    }
  }

  for (const subject of subjects) {
    const result = bySubject[subject];
    result.score = Math.round((result.correct / result.total) * 100);
  }

  return {
    score: Math.round((correctCount / questions.length) * 100),
    correctCount,
    total: questions.length,
    bySubject,
  };
}
