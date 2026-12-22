import { profiles, questions, type ProfileId } from "@/data/quizData";

export type QuizAnswers = Record<string, string>;

export function scoreQuiz(answers: QuizAnswers): ProfileId | null {
  if (questions.some((question) => !answers[question.id])) return null;

  const scores = Object.fromEntries(
    Object.keys(profiles).map((profileId) => [profileId, 0]),
  ) as Record<ProfileId, number>;

  for (const question of questions) {
    const selected = question.options.find((option) => option.id === answers[question.id]);
    if (!selected) return null;
    scores[selected.profileId] += 1;
  }

  const highest = Math.max(...Object.values(scores));
  const tied = new Set<ProfileId>(
    (Object.keys(scores) as ProfileId[]).filter((profileId) => scores[profileId] === highest),
  );

  for (const question of [...questions].reverse()) {
    const selected = question.options.find((option) => option.id === answers[question.id]);
    if (selected && tied.has(selected.profileId)) return selected.profileId;
  }
  return null;
}
