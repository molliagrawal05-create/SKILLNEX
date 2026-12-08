import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, Search } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';

export const CareerRolesPage: React.FC = () => {
  const navigate = useNavigate();
  const { careerRoles, profile, setPreferredRole, notify } = useAppState();
  const [query, setQuery] = useState('');

  const filtered = careerRoles.filter(
    (role) =>
      role.name.toLowerCase().includes(query.toLowerCase()) ||
      role.description.toLowerCase().includes(query.toLowerCase()) ||
      role.requiredSkills.some((s) => s.skillName.toLowerCase().includes(query.toLowerCase()))
  );

  const handleSelectRole = (roleId: string, roleName: string) => {
    setPreferredRole(roleId);
    notify({
      type: 'success',
      title: `Career goal updated to ${roleName}`,
      description: 'Your skill gap analysis and learning roadmap now reflect this role.',
    });
    navigate('/skill-gap');
  };

  return (
    <DashboardLayout title="Career Role Selection" breadcrumb="Career Roles">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-600">
              Select an industry role to benchmark your verified skills and build a tailored roadmap.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter roles or skills..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <Card padding="lg" className="text-center">
            <p className="text-sm text-slate-600">No career roles match &ldquo;{query}&rdquo;.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((role) => {
              const isSelected = profile.preferredCareerRoleId === role.id;
              return (
                <Card key={role.id} padding="md" className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-slate-500">{role.shortTag}</p>
                        <h2 className="font-display text-lg font-semibold text-[#0F172A] mt-0.5">
                          {role.name}
                        </h2>
                      </div>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0D9488] whitespace-nowrap">
                          <Check className="w-3.5 h-3.5" />
                          Selected Goal
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{role.description}</p>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-medium text-slate-500 mb-2">
                        Required Competency Matrix ({role.requiredSkills.length} skills)
                      </p>
                      <div className="divide-y divide-slate-100">
                        {role.requiredSkills.map((sk) => (
                          <div
                            key={sk.id}
                            className="py-1.5 flex items-center justify-between text-xs"
                          >
                            <span className="text-[#0F172A] font-medium">
                              {sk.skillName}{' '}
                              <span className="text-slate-400 font-normal">· {sk.importance}</span>
                            </span>
                            <span className="font-mono tabular-nums text-slate-600">
                              {sk.requiredProficiency}% target
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-500">
                      {role.dataSource} · Updated {role.lastUpdated}
                    </span>

                    <Button
                      variant={isSelected ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => handleSelectRole(role.id, role.name)}
                    >
                      {isSelected ? 'View Gap Analysis' : 'Select Career Goal'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
