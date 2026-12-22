"use client";

import { useRef, useState } from "react";
import { LeadForm, type LeadErrors } from "@/components/quiz/LeadForm";
import { ProgressBar } from "@/components/quiz/ProgressBar";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { ResultView } from "@/components/quiz/ResultView";
import { questions, type ProfileId } from "@/data/quizData";
import { scoreQuiz, type QuizAnswers } from "@/lib/quizScoring";

type Stage = "quiz" | "lead_form" | "result";

export function QuizContainer() {
  const [stage, setStage] = useState<Stage>("quiz");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultProfileId, setResultProfileId] = useState<ProfileId | null>(null);
  const [direction, setDirection] = useState(1);
  const submitLock = useRef(false);

  function selectAnswer(optionId: string) {
    const question = questions[currentQuestionIndex];
    setAnswers((previous) => ({ ...previous, [question.id]: optionId }));
    if (currentQuestionIndex === questions.length - 1) {
      setStage("lead_form");
    } else {
      setDirection(1);
      setCurrentQuestionIndex((current) => current + 1);
    }
  }

  function goBack() {
    if (stage === "lead_form") {
      setStage("quiz");
      setCurrentQuestionIndex(questions.length - 1);
      setDirection(-1);
    } else if (currentQuestionIndex > 0) {
      setDirection(-1);
      setCurrentQuestionIndex((current) => current - 1);
    }
  }

  function submitLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current) return;
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const nextErrors: LeadErrors = {};
    if (cleanName.length < 2) nextErrors.name = "Nama minimal 2 karakter.";
    if (!cleanEmail) nextErrors.email = "Email wajib diisi.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) nextErrors.email = "Masukkan alamat email yang valid.";
    if (questions.some((question) => !answers[question.id])) {
      setStage("quiz");
      setCurrentQuestionIndex(questions.findIndex((question) => !answers[question.id]));
      return;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const profileId = scoreQuiz(answers);
    if (!profileId) {
      setStage("quiz");
      return;
    }
    submitLock.current = true;
    setIsSubmitting(true);
    const payload = { name: cleanName, email: cleanEmail, answers, result: profileId };
    console.info("[BelajarPas] Simulasi submit lead kuis", payload);
    setName(cleanName);
    setEmail(cleanEmail);
    setResultProfileId(profileId);
    setStage("result");
  }

  function restart() {
    submitLock.current = false;
    setStage("quiz");
    setCurrentQuestionIndex(0);
    setAnswers({});
    setName("");
    setEmail("");
    setErrors({});
    setIsSubmitting(false);
    setResultProfileId(null);
    setDirection(1);
  }

  return <div className="w-full max-w-[620px] rounded-[26px] border border-[#e2e8df] bg-[#fbfcf8]/90 p-4 shadow-[0_24px_75px_rgba(44,70,47,.08)] sm:p-7 md:p-9">
    {stage === "quiz" && <><ProgressBar current={currentQuestionIndex + 1} total={questions.length} /><QuestionCard question={questions[currentQuestionIndex]} selectedId={answers[questions[currentQuestionIndex].id]} onSelect={selectAnswer} onBack={goBack} canGoBack={currentQuestionIndex > 0} direction={direction} /></>}
    {stage === "lead_form" && <LeadForm name={name} email={email} errors={errors} isSubmitting={isSubmitting} onNameChange={(value) => { setName(value); if (errors.name) setErrors((previous) => ({ ...previous, name: undefined })); }} onEmailChange={(value) => { setEmail(value); if (errors.email) setErrors((previous) => ({ ...previous, email: undefined })); }} onSubmit={submitLead} onBack={goBack} />}
    {stage === "result" && resultProfileId && <ResultView name={name} profileId={resultProfileId} onRestart={restart} />}
  </div>;
}
