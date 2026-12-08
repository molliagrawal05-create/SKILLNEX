import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { useAppState } from '../context/AppStateContext';

export const AssessmentResultsPage: React.FC = () => {
  const { attempts } = useAppState();
  const latest = attempts[0];

  if (!latest) {
    return (
      <DashboardLayout title="Assessment Results" breadcrumb="Results">
        <EmptyState
          title="No Assessment Results Recorded Yet"
          description="Take a practical topic assessment to see your score, answer explanations, and weak-topic diagnostics."
          action={
            <Link to="/assessments">
              <Button variant="primary" size="md">
                Browse Assessments
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          }
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Assessment Results" breadcrumb="Results">
      <div className="space-y-6">
        <Card padding="lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">
                Most Recent Attempt · {latest.skillName}
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0F172A] mt-1">
                {latest.assessmentTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {latest.weakTopics.length > 0
                  ? `Weak topics flagged for roadmap focus: ${latest.weakTopics.join(', ')}`
                  : 'No weak topics detected in this attempt.'}
              </p>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <p className="font-mono tabular-nums text-4xl font-bold text-[#0D9488]">
                {latest.scorePercent}%
              </p>
              <p className="font-mono tabular-nums text-xs text-slate-500 mt-1">
                {latest.correctCount} / {latest.totalQuestions} correct
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            <Link to="/roadmap">
              <Button variant="primary" size="sm">
                View Updated Roadmap
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
            <Link to="/assessments">
              <Button variant="outline" size="sm">
                Take Another Assessment
              </Button>
            </Link>
          </div>
        </Card>

        {latest.answers.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#0F172A]">
              Question-by-Question Review & Explanations
            </h3>
            {latest.answers.map((ans, idx) => (
              <Card key={ans.questionId} padding="md">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      Question 0{idx + 1} · {ans.topic}
                    </p>
                    <h4 className="text-sm font-semibold text-[#0F172A] mt-1">{ans.prompt}</h4>
                  </div>
                  {ans.isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0D9488] shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600 shrink-0">
                      <XCircle className="w-4 h-4" />
                      Incorrect
                    </span>
                  )}
                </div>

                <div className="mt-3 text-xs space-y-1">
                  <p className="text-slate-600">
                    <strong>Your answer:</strong> {ans.options[ans.selectedIndex]}
                  </p>
                  {!ans.isCorrect && (
                    <p className="text-[#0F766E]">
                      <strong>Correct answer:</strong> {ans.options[ans.correctIndex]}
                    </p>
                  )}
                  <p className="text-slate-700 pt-1">
                    <strong>Explanation:</strong> {ans.explanation}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}

        <Card padding="none">
          <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="font-display text-base font-semibold text-[#0F172A]">
              Assessment History
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-medium">Assessment</th>
                  <th className="px-6 py-3 font-medium">Skill</th>
                  <th className="px-6 py-3 font-medium">Weak Topics</th>
                  <th className="px-6 py-3 font-medium text-right">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attempts.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3 font-medium text-[#0F172A]">{a.assessmentTitle}</td>
                    <td className="px-6 py-3 text-slate-600">{a.skillName}</td>
                    <td className="px-6 py-3 text-xs text-slate-500">
                      {a.weakTopics.length > 0 ? a.weakTopics.join(', ') : 'None'}
                    </td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums font-semibold text-[#0F172A]">
                      {a.scorePercent}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};
