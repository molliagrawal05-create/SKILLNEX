import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, Plus, X, AlertCircle } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';
import type { ResumeRecord } from '../types';

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export const ResumeAnalysisPage: React.FC = () => {
  const { resume, saveResumeExtraction, notify } = useAppState();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  // Editable review state
  const [draftRecord, setDraftRecord] = useState<ResumeRecord | null>(resume);
  const [editableSkills, setEditableSkills] = useState<string[]>(resume?.extractedSkills ?? []);
  const [editableLanguages, setEditableLanguages] = useState<string[]>(
    resume?.extractedLanguages ?? []
  );
  const [editableEducation, setEditableEducation] = useState<string[]>(
    resume?.extractedEducation ?? []
  );
  const [editableProjects, setEditableProjects] = useState<string[]>(
    resume?.extractedProjects ?? []
  );
  const [editableCerts, setEditableCerts] = useState<string[]>(
    resume?.extractedCertifications ?? []
  );
  const [editableExperience, setEditableExperience] = useState<string[]>(
    resume?.extractedExperience ?? []
  );
  const [newSkillInput, setNewSkillInput] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Invalid file type. Please upload a PDF (.pdf) resume.');
      setSelectedFile(null);
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('File exceeds the 5 MB maximum limit.');
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Choose a PDF resume file first.');
      return;
    }
    setError('');
    setAnalyzing(true);

    // Module 1 client preview: read printable text spans inside PDF if uncompressed,
    // and present an honest editable review form (Module 3/5 will run full server PDF + Gemini extraction).
    try {
      const buffer = await selectedFile.arrayBuffer();
      const rawText = new TextDecoder('latin1').decode(buffer);
      const knownKeywords = [
        'Python',
        'JavaScript',
        'TypeScript',
        'React',
        'HTML',
        'CSS',
        'SQL',
        'PostgreSQL',
        'Machine Learning',
        'Deep Learning',
        'Pandas',
        'Scikit-learn',
        'Git',
        'Node.js',
        'Express',
        'FastAPI',
        'Statistics',
      ];
      const detected = knownKeywords.filter((kw) =>
        rawText.toLowerCase().includes(kw.toLowerCase())
      );

      const langSet = ['Python', 'JavaScript', 'TypeScript', 'SQL'].filter((l) =>
        detected.includes(l)
      );
      const techSet = detected.filter((d) => !langSet.includes(d));

      const record: ResumeRecord = {
        id: `res-${Date.now()}`,
        fileName: selectedFile.name,
        fileSizeBytes: selectedFile.size,
        uploadedAt: new Date().toISOString(),
        extractedText:
          detected.length > 0
            ? `Detected ${detected.length} keyword matches inside ${selectedFile.name}.`
            : `Uploaded ${selectedFile.name} (${Math.round(selectedFile.size / 1024)} KB). Compressed PDF text streams will be parsed server-side once Module 3 & 5 backend extraction connects; add or verify items below before saving.`,
        extractedSkills: techSet,
        extractedLanguages: langSet,
        extractedEducation: [],
        extractedProjects: [],
        extractedCertifications: [],
        extractedExperience: [],
        confirmed: false,
        analysisMode: 'client-preview',
      };

      setDraftRecord(record);
      setEditableSkills(techSet);
      setEditableLanguages(langSet);
      setEditableEducation([]);
      setEditableProjects([]);
      setEditableCerts([]);
      setEditableExperience([]);
      notify({
        type: 'info',
        title: 'Resume staged for review',
        description: 'Verify or edit the extracted items below before saving.',
      });
    } catch {
      setError('Could not read the selected file.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleConfirmSave = () => {
    if (!draftRecord) return;
    const updated: ResumeRecord = {
      ...draftRecord,
      extractedSkills: editableSkills,
      extractedLanguages: editableLanguages,
      extractedEducation: editableEducation,
      extractedProjects: editableProjects,
      extractedCertifications: editableCerts,
      extractedExperience: editableExperience,
      confirmed: true,
    };
    saveResumeExtraction(updated, [...editableLanguages, ...editableSkills]);
    setDraftRecord(updated);
    notify({
      type: 'success',
      title: 'Resume skills saved',
      description: 'Saved as resume-claimed skills (assessments are still recommended to verify mastery).',
    });
  };

  const addEditableSkill = () => {
    const clean = newSkillInput.trim();
    if (!clean) return;
    if (!editableSkills.includes(clean)) {
      setEditableSkills((prev) => [...prev, clean]);
    }
    setNewSkillInput('');
  };

  return (
    <DashboardLayout title="Resume Analysis" breadcrumb="Resume Analysis">
      <div className="space-y-6">
        <Card padding="lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                Upload Your PDF Resume
              </h2>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                Accepted format: <span className="font-mono">.pdf</span> up to{' '}
                <span className="font-mono tabular-nums">5 MB</span>. Only skills actually present
                in your resume are extracted, and resume keywords are clearly separated from
                practically assessed skills.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-[#0F172A] cursor-pointer whitespace-nowrap">
                <Upload className="w-4 h-4 text-[#1D4ED8]" />
                <span>{selectedFile ? selectedFile.name : 'Choose PDF File'}</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              <Button
                variant="primary"
                size="md"
                onClick={handleAnalyze}
                loading={analyzing}
                disabled={!selectedFile}
              >
                Analyze Resume
              </Button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </Card>

        {draftRecord ? (
          <Card padding="lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                    Review Extracted Resume Data
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    File: {draftRecord.fileName} ·{' '}
                    <span className="font-mono tabular-nums">
                      {Math.round(draftRecord.fileSizeBytes / 1024)} KB
                    </span>{' '}
                    · {draftRecord.confirmed ? 'Confirmed & Saved' : 'Pending Review'}
                  </p>
                </div>
              </div>

              <Button variant="primary" size="md" onClick={handleConfirmSave}>
                <CheckCircle2 className="w-4 h-4" />
                Confirm & Save to Profile
              </Button>
            </div>

            <div className="mt-5 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600">
              {draftRecord.extractedText}
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-[#0F172A] mb-2">
                  Extracted Programming Languages
                </h4>
                <div className="flex flex-wrap gap-2">
                  {editableLanguages.length === 0 ? (
                    <span className="text-xs text-slate-500">None detected automatically.</span>
                  ) : (
                    editableLanguages.map((lang) => (
                      <span
                        key={lang}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 text-xs font-medium text-[#0F172A]"
                      >
                        {lang}
                        <button
                          type="button"
                          onClick={() =>
                            setEditableLanguages((prev) => prev.filter((x) => x !== lang))
                          }
                          aria-label={`Remove ${lang}`}
                          className="text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#0F172A] mb-2">
                  Extracted Technical Skills
                </h4>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    placeholder="Add skill from your resume..."
                    className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300"
                  />
                  <Button type="button" variant="outline" size="sm" onClick={addEditableSkill}>
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {editableSkills.length === 0 ? (
                    <span className="text-xs text-slate-500">
                      Add any missing technical skills above before confirming.
                    </span>
                  ) : (
                    editableSkills.map((sk) => (
                      <span
                        key={sk}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 text-xs font-medium text-[#1D4ED8]"
                      >
                        {sk}
                        <button
                          type="button"
                          onClick={() =>
                            setEditableSkills((prev) => prev.filter((x) => x !== sk))
                          }
                          aria-label={`Remove ${sk}`}
                          className="text-blue-400 hover:text-red-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                  Education (One per line)
                </label>
                <textarea
                  rows={3}
                  value={editableEducation.join('\n')}
                  onChange={(e) =>
                    setEditableEducation(e.target.value.split('\n').filter((l) => l.trim()))
                  }
                  placeholder="B.Tech in Computer Science (2023–2027)"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                  Projects (One per line)
                </label>
                <textarea
                  rows={3}
                  value={editableProjects.join('\n')}
                  onChange={(e) =>
                    setEditableProjects(e.target.value.split('\n').filter((l) => l.trim()))
                  }
                  placeholder="Student Task API — Built with Python & PostgreSQL"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>
            </div>
          </Card>
        ) : (
          <Card padding="lg" className="text-center">
            <p className="text-sm font-medium text-[#0F172A]">No resume uploaded yet</p>
            <p className="text-xs text-slate-500 mt-1">
              Select a PDF file above to review extracted skills, education, and projects.
            </p>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};
