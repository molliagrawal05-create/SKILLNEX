import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Layers,
  Compass,
  ClipboardCheck,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { PublicLayout } from '../layouts/PublicLayout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { CAREER_ROLES } from '../data/industryCatalog';

const WORKFLOW_STEPS = [
  { num: '01', title: 'Student Registration', desc: 'Create your academic account and target graduation timeline.' },
  { num: '02', title: 'Profile Creation', desc: 'Add coursework, programming languages, projects, and internships.' },
  { num: '03', title: 'Resume Analysis', desc: 'Upload a PDF resume and review extracted skills before saving.' },
  { num: '04', title: 'Career Selection', desc: 'Pick an industry track such as AI/ML Engineer or Web Developer.' },
  { num: '05', title: 'Skill Gap Analysis', desc: 'Compare your verified evidence against role requirements.' },
  { num: '06', title: 'Learning Roadmap', desc: 'Follow a Beginner-to-Advanced plan with curated free resources.' },
  { num: '07', title: 'Skill Assessment', desc: 'Prove practical mastery with topic quizzes and mistake explanations.' },
  { num: '08', title: 'Progress Tracking', desc: 'Track proficiency growth and readiness over time.' },
];

export const LandingPage: React.FC = () => {
  const [previewRoleId, setPreviewRoleId] = useState<string>('ai-ml-engineer');
  const [heroImgError, setHeroImgError] = useState(false);
  const [deskImgError, setDeskImgError] = useState(false);

  const previewRole =
    CAREER_ROLES.find((r) => r.id === previewRoleId) || CAREER_ROLES[0];

  // Sample illustrative comparison strictly labeled as demonstration preview
  const sampleChartData = previewRole.requiredSkills.slice(0, 6).map((req, idx) => ({
    skill: req.skillName,
    Required: req.requiredProficiency,
    SampleStudent: idx === 0 ? 75 : idx === 1 ? 50 : idx === 2 ? 35 : 0,
  }));

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#0D9488] mb-3">
                Your Skills. Your Future. Your Industry Readiness.
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.12] [text-wrap:balance]">
                Bridge Your Skill Gap. Build Your Future.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                SKILLNEX AI helps college students measure how their current skills align with
                real industry engineering roles, separate resume claims from verified ability, and
                follow an actionable learning roadmap.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/register">
                  <Button variant="primary" size="lg">
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <a
                  href="#how-it-works"
                  className="text-sm font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors px-2 py-2"
                >
                  See How It Works
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span>7 Industry Career Tracks</span>
                <span aria-hidden="true">·</span>
                <span>Evidence-Weighted Skill Scoring</span>
                <span aria-hidden="true">·</span>
                <span>Verified Free Documentation Paths</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_student_workspace_1796715711897.jpg"
                    alt="College engineering students collaborating on laptops in a study studio"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] text-white">
                    <Layers className="w-10 h-10 text-[#0D9488] mb-3" />
                    <p className="font-display text-lg font-semibold">SKILLNEX AI Workspace</p>
                    <p className="text-sm text-slate-300 mt-1 text-center">
                      Structured skill diagnostics for university engineering students.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] [text-wrap:balance]">
              How SKILLNEX AI Takes You From Resume to Role-Ready
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Every step builds on verified evidence so you always know what you have mastered,
              what needs practice, and what to learn next.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((step) => (
              <Card key={step.num} padding="md" className="flex flex-col justify-between">
                <div>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#1D4ED8]">
                    Step {step.num}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Feature Overview (Asymmetric Bento Grid) */}
      <section id="features" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] [text-wrap:balance]">
              Built Around Practical Evidence, Not Generic Advice
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Four core engines work together to keep your study hours focused on high-impact gaps.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 flex flex-col justify-between" padding="lg">
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-[#1D4ED8] mb-3">
                  <FileSearch className="w-4 h-4" />
                  <span>01. Honest Resume & Profile Extraction</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                  Extracts only what is actually in your PDF resume
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-2xl">
                  Upload your PDF resume to extract technical skills, programming languages, projects,
                  certifications, and internships. You review and edit every extracted item before
                  saving, and resume keywords are explicitly distinguished from practically assessed
                  proficiency.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
                <div>
                  <p className="font-semibold text-[#0F172A]">Zero Fabricated Skills</p>
                  <p className="mt-1">Only documented skills enter your baseline.</p>
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A]">Editable Review</p>
                  <p className="mt-1">Confirm or adjust extracted entries anytime.</p>
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A]">Evidence Distinction</p>
                  <p className="mt-1">Resume claims never overwrite quiz proof.</p>
                </div>
              </div>
            </Card>

            <Card padding="lg" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-[#0D9488] mb-3">
                  <ClipboardCheck className="w-4 h-4" />
                  <span>02. Practical Assessments</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                  Topic quizzes that adapt your roadmap
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Evaluate Python, SQL, Machine Learning, and React fundamentals with instant scoring,
                  question-by-question explanations, and automatic weak-topic detection.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/assessments"
                  className="text-sm font-medium text-[#1D4ED8] hover:underline inline-flex items-center gap-1"
                >
                  Explore Assessment Topics
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>

            <Card padding="lg">
              <div className="flex items-center gap-2 text-sm font-medium text-[#1D4ED8] mb-3">
                <Compass className="w-4 h-4" />
                <span>03. Explainable Gap Engine</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                Clear priority rankings
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Separates skills into Available, Needs Practice, and Missing—explaining why each
                skill is required and which prerequisites come first.
              </p>
            </Card>

            <Card className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 items-center" padding="lg">
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-[#0D9488] mb-3">
                  <TrendingUp className="w-4 h-4" />
                  <span>04. Personalized Learning Roadmap</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                  Beginner to Advanced study sequence with real free docs
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Links directly to official documentation and trusted free learning platforms—never
                  broken URLs—and tracks completed practice tasks toward your target role.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                {!deskImgError ? (
                  <img
                    src="/src/assets/images/learning_roadmap_desk_1796715711108.jpg"
                    alt="Engineering notebook with architecture diagrams beside laptop terminal"
                    referrerPolicy="no-referrer"
                    onError={() => setDeskImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-slate-500 text-sm">
                    Structured Beginner to Advanced Learning Path
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Skill Gap Analysis & Learning Path Interactive Preview */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">
                Sample Curriculum Preview · Demonstration Data
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Preview: Skill Gap Analysis & Learning Path
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
              {CAREER_ROLES.slice(0, 4).map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setPreviewRoleId(role.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    previewRoleId === role.id
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {role.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Skill Gap Preview Chart */}
            <Card className="lg:col-span-7" padding="md">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0F172A]">
                    {previewRole.name} — Required vs. Sample Student Evidence
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Source: {previewRole.dataSource} · Updated {previewRole.lastUpdated}
                  </p>
                </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sampleChartData} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="skill" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip />
                    <Bar dataKey="Required" name="Target Proficiency (%)" fill="#0F172A" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="SampleStudent" name="Sample Evidence (%)" fill="#0D9488" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Personalized Learning Path Preview */}
            <Card className="lg:col-span-5" padding="md">
              <h3 className="font-display text-base font-semibold text-[#0F172A]">
                Sample Roadmap Sequence
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 mb-4">
                Ordered from foundational prerequisites to role-specific mastery
              </p>

              <ol className="divide-y divide-slate-100">
                {previewRole.requiredSkills.slice(0, 5).map((req, idx) => (
                  <li key={req.id} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#0F172A]">
                        <span className="font-mono tabular-nums text-xs text-[#1D4ED8] mr-2">
                          0{idx + 1}.
                        </span>
                        {req.skillName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{req.category}</p>
                    </div>
                    <span className="font-mono tabular-nums text-xs text-slate-600 whitespace-nowrap">
                      Target {req.requiredProficiency}%
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <Link to="/register">
                  <Button variant="primary" size="md" className="w-full">
                    Analyze Your Own Skills
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits for Students */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] [text-wrap:balance]">
                Why College Students Use SKILLNEX AI Before Campus Placements
              </h2>
              <p className="mt-3 text-slate-600 text-base leading-relaxed">
                Replace guesswork and scattered tutorials with a measurable readiness baseline.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: 'Stop Guessing What to Learn',
                  desc: 'See exact skill gaps between your coursework and entry-level job requirements.',
                },
                {
                  title: 'Verify Resume Claims Early',
                  desc: 'Spot topics you listed on your resume that still need hands-on quiz validation.',
                },
                {
                  title: 'Study With Trusted Free Docs',
                  desc: 'Every roadmap step points to official documentation and open university courses.',
                },
                {
                  title: 'Measure Real Growth',
                  desc: 'Watch readiness estimates climb only as you pass assessments and finish tasks.',
                },
              ].map((b) => (
                <div key={b.title} className="border-t border-slate-200 pt-4">
                  <div className="flex items-center gap-2 text-[#0F172A] font-semibold text-base">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                    <span>{b.title}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
