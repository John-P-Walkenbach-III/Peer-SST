import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import {
  CheckCircle2,
  XCircle,
  ClipboardCheck,
  RotateCcw,
  Award,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { db } from "../../lib/firebase";
import { SEED_QUIZZES } from "../../data/quizzesSeed";
import type { Quiz, QuizQuestion } from "../../types/training";
import { useStudentProgress } from "../curriculum/useStudentProgress";

export function QuizzesPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>(SEED_QUIZZES);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);

  const { progress, saveProgress } = useStudentProgress();

  useEffect(() => {
    const q = query(collection(db, "quizzes"), orderBy("weekNumber"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const remote = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Quiz));
          setQuizzes(remote);
        }
      },
      () => {
        // Fallback silently to SEED_QUIZZES
      }
    );
    return unsub;
  }, []);

  const activeQuiz = useMemo(
    () => quizzes.find((q) => q.id === activeQuizId) ?? null,
    [quizzes, activeQuizId]
  );

  const startQuiz = (quiz: Quiz) => {
    setActiveQuizId(quiz.id);
    setAnswers({});
    setSubmitted(false);
  };

  const toggleOption = (question: QuizQuestion, optionId: string) => {
    if (submitted) return;
    setAnswers((prev) => {
      const current = prev[question.id] ?? [];
      if (question.type === "multi-select") {
        const exists = current.includes(optionId);
        return {
          ...prev,
          [question.id]: exists
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        };
      }
      return { ...prev, [question.id]: [optionId] };
    });
  };

  const isQuestionCorrect = (question: QuizQuestion) => {
    const selected = [...(answers[question.id] ?? [])].sort();
    const expected = [...question.correctOptionIds].sort();
    return (
      selected.length === expected.length &&
      selected.every((val, idx) => val === expected[idx])
    );
  };

  const scoreSummary = useMemo(() => {
    if (!activeQuiz) return { correctCount: 0, total: 0, percent: 0, passed: false };
    const total = activeQuiz.questions.length;
    const correctCount = activeQuiz.questions.filter(isQuestionCorrect).length;
    const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = percent >= activeQuiz.passingScorePercent;
    return { correctCount, total, percent, passed };
  }, [activeQuiz, answers]);

  const handleSubmit = async () => {
    if (!activeQuiz || submitted) return;
    setSubmitted(true);

    await saveProgress((prev) => ({
      ...prev,
      quizAttempts: [
        ...(prev.quizAttempts ?? []),
        {
          quizId: activeQuiz.id,
          scorePercent: scoreSummary.percent,
          passed: scoreSummary.passed,
          completedAt: Date.now(),
        },
      ],
    }));
  };

  const getBestAttempt = (quizId: string) => {
    const attempts = (progress?.quizAttempts ?? []).filter((a) => a.quizId === quizId);
    if (attempts.length === 0) return null;
    return attempts.reduce((best, curr) =>
      curr.scorePercent > best.scorePercent ? curr : best
    );
  };

  // Active Quiz Runner View
  if (activeQuiz) {
    const allAnswered = activeQuiz.questions.every(
      (q) => (answers[q.id]?.length ?? 0) > 0
    );

    return (
      <div className="space-y-6 max-w-3xl">
        <button
          type="button"
          onClick={() => setActiveQuizId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all quizzes</span>
        </button>

        <div className="bg-surface-elevated border border-border rounded-2xl overflow-hidden shadow-2xs">
          <div className="bg-accent text-white p-6 sm:p-8 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/85">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                Week {activeQuiz.weekNumber} · Pass Threshold {activeQuiz.passingScorePercent}%
              </span>
            </div>
            <h1 className="font-serif text-3xl leading-tight">{activeQuiz.title}</h1>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {submitted && (
              <div
                className={`p-5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  scoreSummary.passed
                    ? "bg-accent-soft/75 border-accent/25 text-ink"
                    : "bg-amber-50 border-amber-200 text-ink"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="font-serif text-xl">
                      Score: {scoreSummary.percent}% ({scoreSummary.correctCount}/
                      {scoreSummary.total})
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {scoreSummary.passed
                        ? "Great work—you met the mastery threshold for this check."
                        : "Review the explanations below and try again whenever you're ready."}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => startQuiz(activeQuiz)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-elevated border border-border text-xs font-medium hover:bg-surface transition cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-accent" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            )}

            <div className="space-y-7">
              {activeQuiz.questions.map((question, idx) => {
                const selectedIds = answers[question.id] ?? [];
                const correct = submitted ? isQuestionCorrect(question) : null;

                return (
                  <div key={question.id} className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-sm sm:text-base font-medium text-ink leading-snug">
                        <span className="font-mono text-xs text-accent mr-2">
                          Q{idx + 1}.
                        </span>
                        {question.prompt}
                      </h2>
                      {submitted && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                            correct ? "text-accent" : "text-red-700"
                          }`}
                        >
                          {correct ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Correct</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4" />
                              <span>Review</span>
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    {question.type === "multi-select" && (
                      <p className="text-xs text-ink-muted">Select all that apply</p>
                    )}

                    <div className="space-y-2">
                      {question.options.map((opt) => {
                        const isSelected = selectedIds.includes(opt.id);
                        const isRightOption = question.correctOptionIds.includes(opt.id);

                        let optionStyle =
                          "border-border bg-surface hover:bg-white text-ink";
                        if (submitted) {
                          if (isRightOption) {
                            optionStyle =
                              "border-accent bg-accent-soft/70 text-ink font-medium";
                          } else if (isSelected && !isRightOption) {
                            optionStyle =
                              "border-red-300 bg-red-50 text-red-900";
                          } else {
                            optionStyle = "border-border bg-surface/60 text-ink-muted";
                          }
                        } else if (isSelected) {
                          optionStyle =
                            "border-accent bg-accent-soft/60 text-ink font-medium";
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={submitted}
                            onClick={() => toggleOption(question, opt.id)}
                            className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition cursor-pointer ${optionStyle}`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div className="p-3.5 rounded-xl bg-surface border border-border text-xs text-ink-muted leading-relaxed">
                        <strong className="text-ink">Why this matters: </strong>
                        {question.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!submitted && (
              <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                <span className="text-xs text-ink-muted">
                  {Object.keys(answers).length} of {activeQuiz.questions.length} answered
                </span>
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmit}
                  className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-40 transition cursor-pointer"
                >
                  Submit Quiz
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Quiz Hub View
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-accent text-white p-7 sm:p-8 shadow-xs space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/85">
          <ClipboardCheck className="w-3.5 h-3.5" />
          <span>Interactive Quizzes · I.Q.</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl leading-tight">
          Scenario &amp; Knowledge Checks
        </h1>
        <p className="text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed">
          Practice peer support judgment across real-world scenarios, boundaries,
          and compassionate care—with instant explanations.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-4">
        {quizzes.map((quiz) => {
          const best = getBestAttempt(quiz.id);

          return (
            <div
              key={quiz.id}
              className="bg-surface-elevated border border-border rounded-2xl p-6 flex flex-col justify-between gap-5 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded-lg bg-accent-soft text-accent font-medium">
                    Week {quiz.weekNumber}
                  </span>
                  {best && (
                    <span
                      className={`font-mono text-xs px-2.5 py-0.5 rounded-lg border ${
                        best.passed
                          ? "bg-accent-soft/70 border-accent/25 text-accent"
                          : "bg-surface border-border text-ink-muted"
                      }`}
                    >
                      Best: {best.scorePercent}%
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-2xl text-ink">{quiz.title}</h2>
                <p className="text-xs text-ink-muted">
                  {quiz.questions.length} questions · {quiz.passingScorePercent}% to pass
                </p>
              </div>

              <button
                type="button"
                onClick={() => startQuiz(quiz)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 transition cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{best ? "Practice Again" : "Start Quiz"}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}