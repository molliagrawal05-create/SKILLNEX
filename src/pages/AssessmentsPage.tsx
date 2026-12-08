import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';
import type { AssessmentAttempt, SkillAssessment } from '../types';

export const AssessmentsPage: React.FC = () => {
  const navigate = useNavigate();
  const { assessments, attempts, recordAssessmentAttempt, notify } = useAppState();

  const [activeAssessment, setActiveAssessment] = useState<SkillAssessment | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const startQuiz = (quiz: SkillAssessment) => {
    setActiveAssessment(quiz);
    setAnswers({});
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    if (!activeAssessment) return;
    const total = activeAssessment.questions.length;
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < total) {
      notify({
        type: 'error',
        title: 'Incomplete assessment',
        description: `Please answer all ${total} questions before submitting.`,
      });
      return;
    }

    let correctCount = 0;
    const weakTopicsSet = new Set<string>();

    const answerRecords = activeAssessment.questions.map((q) => {
      const selectedIndex = answers[q.id];
      const isCorrect = selectedIndex === q.correctIndex;
      if (isCorrect) {
        correctCount += 1;
      } else {
        weakTopicsSet.add(q.topic);
      }
      return {
        questionId: q.id,
        topic: q.topic,
        selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
        prompt: q.prompt,
        options: q.options,
      };
    });

    const scorePercent = Math.round((correctCount / total) * 100);
    const attempt: AssessmentAttempt = {
      id: `att-${Date.now()}`,
      assessmentId: activeAssessment.id,
      assessmentTitle: activeAssessment.title,
      skillName: activeAssessment.skillName,
      scorePercent,
      correctCount,
      totalQuestions: total,
      weakTopics: Array.from(weakTopicsSet),
      completedAt: new Date().toISOString(),
      answers: answerRecords,
    };

    recordAssessmentAttempt(attempt);
    setActiveAssessment(null);
    notify({
      type: 'success',
      title: `Assessment scored: ${scorePercent}%`,
      description: `Your ${activeAssessment.skillName} proficiency estimate has been updated.`,
    });
    navigate('/assessments/results');
  };

  if (activeAssessment) {
    const total = activeAssessment.questions.length;
    const answered = Object.keys(answers).length;

    return (
      <DashboardLayout title={activeAssessment.title} breadcrumb="Skill Assessment">
        <div className="max-w-3xl mx-auto space-y-6">
          <Card padding="md">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">
                  {activeAssessment.category} · {activeAssessment.difficulty}
                </p>
                <h2 className="font-display text-xl font-bold text-[#0F172A] mt-0.5">
                  {activeAssessment.title}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono tabular-nums text-xs text-slate-600">
                  Answered {answered}/{total}
                </span>
                <Button variant="ghost" size="sm" onClick={() => setActiveAssessment(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          </Card>

          {activeAssessment.questions.map((q, idx) => (
            <Card key={q.id} padding="md">
              <p className="text-xs font-medium text-[#1D4ED8] mb-1">
                Question <span className="font-mono tabular-nums">0{idx + 1}</span> · Topic: {q.topic}
              </p>
              <h3 className="text-base font-medium text-[#0F172A]">{q.prompt}</h3>

              {q.codeSnippet && (
                <pre className="mt-3 p-3.5 rounded-lg bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto">
                  <code>{q.codeSnippet}</code>
                </pre>
              )}

              <div className="mt-4 space-y-2">
                {q.options.map((opt, optIdx) => {
                  const selected = answers[q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#1D4ED8] bg-blue-50/60 text-[#0F172A] font-medium'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="font-mono text-xs text-slate-400 mr-2.5">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </Card>
          ))}

          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" size="md" onClick={() => setActiveAssessment(null)}>
              Exit Without Saving
            </Button>
            <Button variant="primary" size="lg" onClick={handleSubmitQuiz}>
              Submit Assessment & Grade
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Skill Assessments" breadcrumb="Assessments">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-600 max-w-2xl">
            Complete practical topic quizzes to turn self-reported or resume skills into verified
            proficiency evidence. Weak topics automatically update your roadmap priorities.
          </p>
          {attempts.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => navigate('/assessments/results')}>
              View Assessment Results ({attempts.length})
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assessments.map((quiz) => {
            const latest = attempts.find((a) => a.assessmentId === quiz.id);
            return (
              <Card key={quiz.id} padding="md" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {quiz.category} · {quiz.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {quiz.estimatedMinutes} min
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-semibold text-[#0F172A] mt-2">
                    {quiz.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {quiz.description}
                  </p>

                  {latest && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-medium text-[#0D9488]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Latest Score: <span className="font-mono tabular-nums">{latest.scorePercent}%</span>
                      </span>
                      <span className="text-slate-500">
                        {latest.correctCount}/{latest.totalQuestions} correct
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="font-mono tabular-nums text-xs text-slate-500">
                    {quiz.questions.length} questions
                  </span>
                  <Button variant="primary" size="sm" onClick={() => startQuiz(quiz)}>
                    {latest ? 'Retake Assessment' : 'Start Assessment'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};
