import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useAppState } from '../context/AppStateContext';
import type { GapStatus } from '../types';

export const SkillGapPage: React.FC = () => {
  const { careerRoles, selectedRole, gapReport, setPreferredRole } = useAppState();
  const [filter, setFilter] = useState<'all' | GapStatus>('all');

  const filteredItems =
    filter === 'all'
      ? gapReport.items
      : gapReport.items.filter((item) => item.status === filter);

  const chartData = gapReport.items.map((item) => ({
    skill: item.skillName,
    Current: item.currentEvidenceScore,
    Required: item.requiredProficiency,
  }));

  const statusLabel = (s: GapStatus) =>
    s === 'available'
      ? 'Already Available (Verified)'
      : s === 'needs_practice'
        ? 'Skills to Improve'
        : 'Missing Skill';

  return (
    <DashboardLayout title="Skill Gap Analysis" breadcrumb="Skill Gap Analysis">
      <div className="space-y-6">
        {/* Role Switcher & Readiness Summary */}
        <Card padding="md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs text-slate-500">
                Evidence-Weighted Comparison · Resume claims alone cap at 55% until verified by assessment
              </p>
              <h2 className="font-display text-xl font-bold text-[#0F172A] mt-1">
                {selectedRole.name} Readiness: {gapReport.readinessScore}/100
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                {gapReport.summaryExplanation}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <select
                aria-label="Select career role"
                value={selectedRole.id}
                onChange={(e) => setPreferredRole(e.target.value)}
                className="px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              >
                {careerRoles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <Link to="/roadmap">
                <Button variant="primary" size="md">
                  Open Learning Roadmap
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Chart + Group Counts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-8" padding="md">
            <h3 className="font-display text-base font-semibold text-[#0F172A] mb-1">
              Current Evidence vs. Target Industry Proficiency
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Source: {selectedRole.dataSource} · Updated {selectedRole.lastUpdated}
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="skill" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Current" name="Your Evidence (%)" fill="#0D9488" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Required" name="Role Target (%)" fill="#0F172A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="lg:col-span-4 flex flex-col justify-between" padding="md">
            <div className="space-y-4">
              <h3 className="font-display text-base font-semibold text-[#0F172A]">
                Gap Breakdown
              </h3>
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Already Available (Verified)</span>
                  <span className="font-mono tabular-nums font-semibold text-[#0D9488]">
                    {gapReport.availableCount}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Skills to Improve</span>
                  <span className="font-mono tabular-nums font-semibold text-amber-700">
                    {gapReport.needsPracticeCount}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Missing Skills</span>
                  <span className="font-mono tabular-nums font-semibold text-red-700">
                    {gapReport.missingCount}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 space-y-2">
              <p className="text-xs text-slate-600">
                Want to verify a skill you already know? Complete a topic quiz to raise your
                evidence score.
              </p>
              <Link to="/assessments">
                <Button variant="outline" size="sm" className="w-full">
                  Go to Skill Assessments
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* Filter Bar + Detailed Skill Table */}
        <Card padding="none">
          <div className="p-4 sm:px-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-base font-semibold text-[#0F172A]">
              Skill-by-Skill Diagnostic & Explanations
            </h3>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'missing', label: 'Missing' },
                  { id: 'needs_practice', label: 'Improve' },
                  { id: 'available', label: 'Available' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredItems.map((item) => (
              <div key={item.skillName} className="p-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.importance} Priority</span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-[#0F172A] mt-0.5">
                    {item.skillName}
                  </h4>
                  <p className="text-xs font-medium mt-1 text-slate-700">
                    {statusLabel(item.status)}
                    {item.source !== 'none' && ` · Evidence: ${item.source}`}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <ProgressBar
                    value={item.currentEvidenceScore}
                    max={item.requiredProficiency}
                    label={`Evidence ${item.currentEvidenceScore}% / Target ${item.requiredProficiency}%`}
                    tone={
                      item.status === 'available'
                        ? 'teal'
                        : item.status === 'needs_practice'
                          ? 'amber'
                          : 'slate'
                    }
                    showPercent={false}
                  />
                </div>

                <div className="lg:col-span-5 text-xs text-slate-600 space-y-1">
                  <p>
                    <strong className="text-[#0F172A]">Why required:</strong> {item.whyRequired}
                  </p>
                  <p>
                    <strong className="text-[#0F172A]">Next step:</strong> {item.recommendation}
                  </p>
                  {item.prerequisites.length > 0 && (
                    <p className="text-slate-500">
                      Prerequisites: {item.prerequisites.join(', ')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};
