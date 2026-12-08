import React, { useState } from 'react';
import { ExternalLink, CheckSquare, Square } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useAppState } from '../context/AppStateContext';

export const RoadmapPage: React.FC = () => {
  const { selectedRole, roadmap, toggleRoadmapTask, profile, notify } = useAppState();
  const [stageFilter, setStageFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>(
    'All'
  );

  const completedCount = roadmap.filter((t) => t.completed).length;
  const totalHours = roadmap.reduce((acc, t) => acc + t.estimatedHours, 0);
  const remainingHours = roadmap
    .filter((t) => !t.completed)
    .reduce((acc, t) => acc + t.estimatedHours, 0);
  const estimatedWeeks = Math.max(
    1,
    Math.ceil(remainingHours / Math.max(1, profile.weeklyHoursGoal || 8))
  );

  const visibleTasks =
    stageFilter === 'All' ? roadmap : roadmap.filter((t) => t.stage === stageFilter);

  const handleToggle = (id: string, title: string, wasCompleted: boolean) => {
    toggleRoadmapTask(id);
    notify({
      type: wasCompleted ? 'info' : 'success',
      title: wasCompleted ? 'Task marked incomplete' : 'Task completed',
      description: title,
    });
  };

  return (
    <DashboardLayout title="Personalized Learning Roadmap" breadcrumb="Learning Roadmap">
      <div className="space-y-6">
        <Card padding="md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs text-slate-500">
                Career Track: {selectedRole.name} · Weekly Goal:{' '}
                <span className="font-mono tabular-nums">{profile.weeklyHoursGoal || 8} hrs/wk</span>
              </p>
              <h2 className="font-display text-xl font-bold text-[#0F172A] mt-1">
                Adaptive Step-by-Step Study Plan
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Ordered from foundational prerequisites to advanced portfolio application using
                curated, free official documentation.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0 text-right">
              <div>
                <p className="text-xs text-slate-500">Completed</p>
                <p className="font-mono tabular-nums text-lg font-bold text-[#0F172A]">
                  {completedCount}/{roadmap.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Remaining</p>
                <p className="font-mono tabular-nums text-lg font-bold text-[#0F172A]">
                  {remainingHours}h / {totalHours}h
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Est. Pace</p>
                <p className="font-mono tabular-nums text-lg font-bold text-[#0D9488]">
                  ~{estimatedWeeks} wks
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <ProgressBar
              value={completedCount}
              max={Math.max(1, roadmap.length)}
              label="Overall Roadmap Completion"
              tone="teal"
            />
          </div>
        </Card>

        {/* Stage Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => setStageFilter(stage)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  stageFilter === stage
                    ? 'bg-[#0F172A] text-white'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500">
            Showing <span className="font-mono tabular-nums">{visibleTasks.length}</span> roadmap
            steps
          </span>
        </div>

        {/* Roadmap Steps */}
        <div className="space-y-4">
          {visibleTasks.map((task) => (
            <Card key={task.id} padding="md">
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  onClick={() => handleToggle(task.id, task.topicTitle, task.completed)}
                  aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                  className="mt-1 text-[#1D4ED8] hover:text-[#0D9488] transition-colors cursor-pointer shrink-0"
                >
                  {task.completed ? (
                    <CheckSquare className="w-5 h-5 text-[#0D9488]" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums font-semibold text-[#1D4ED8]">
                        Step 0{task.stepNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{task.stage}</span>
                      <span aria-hidden="true">·</span>
                      <span>{task.priority} Priority</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{task.estimatedHours} hrs</span>
                    </div>

                    <span
                      className={`text-xs font-medium ${
                        task.completed ? 'text-[#0D9488]' : 'text-slate-500'
                      }`}
                    >
                      {task.completed ? 'Completed' : 'Pending'}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-lg font-semibold mt-1 ${
                      task.completed ? 'line-through text-slate-400' : 'text-[#0F172A]'
                    }`}
                  >
                    {task.topicTitle}
                  </h3>

                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{task.objective}</p>

                  <div className="mt-3 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-700 space-y-1">
                    <p>
                      <strong className="text-[#0F172A]">Why suggested:</strong>{' '}
                      {task.reasonSuggested}
                    </p>
                    <p>
                      <strong className="text-[#0F172A]">Practice task:</strong> {task.practiceTask}
                    </p>
                  </div>

                  {task.resources.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      {task.resources.map((res) => (
                        <a
                          key={res.id}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline"
                        >
                          <span>
                            {res.title} ({res.provider})
                          </span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};
