'use client';

import { useState } from 'react';
import { Resume, Education, Experience, Skill, Project, Certification, Award, Language, CustomSection } from '@/types';
import PersonalInfoSection from './sections/PersonalInfoSection';
import EducationSection from './sections/EducationSection';
import ExperienceSection from './sections/ExperienceSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import CertificationsSection from './sections/CertificationsSection';
import AwardsSection from './sections/AwardsSection';
import LanguagesSection from './sections/LanguagesSection';
import CustomSections from './sections/CustomSections';
import ResumePreview from './ResumePreview';
import { exportResumeToPDF } from '@/lib/pdfExport';

interface ResumeBuilderProps {
  resume: Resume;
  onUpdate: (updatedResume: Resume) => void;
  onSave: () => Promise<void>;
}

export default function ResumeBuilder({ resume, onUpdate, onSave }: ResumeBuilderProps) {
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [saving, setSaving] = useState(false);

  const updateResume = (updates: Partial<Resume>) => {
    onUpdate({ ...resume, ...updates });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-80px)]">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 bg-white">
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900">Sections</h2>
          <div className="mt-4 space-y-2">
            <button
              onClick={() => setActiveTab('edit')}
              className={`w-full rounded-md px-3 py-2 text-left text-sm ${
                activeTab === 'edit'
                  ? 'bg-blue-100 text-blue-900'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`w-full rounded-md px-3 py-2 text-left text-sm ${
                activeTab === 'preview'
                  ? 'bg-blue-100 text-blue-900'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              👁️ Preview
            </button>
          </div>
        </div>

        <div className="border-t border-gray-200 p-4 space-y-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Saving...' : '💾 Save Resume'}
          </button>
          <button
            onClick={() => exportResumeToPDF(resume)}
            className="w-full rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            📄 Export to PDF
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'edit' ? (
          <div className="p-6">
            <PersonalInfoSection
              personalInfo={resume.personalInfo}
              onChange={(personalInfo) => updateResume({ personalInfo })}
            />

            <EducationSection
              education={resume.sections.education}
              onChange={(education) =>
                updateResume({
                  sections: { ...resume.sections, education },
                })
              }
            />

            <ExperienceSection
              experience={resume.sections.experience}
              onChange={(experience) =>
                updateResume({
                  sections: { ...resume.sections, experience },
                })
              }
            />

            <SkillsSection
              skills={resume.sections.skills}
              onChange={(skills) =>
                updateResume({
                  sections: { ...resume.sections, skills },
                })
              }
            />

            <ProjectsSection
              projects={resume.sections.projects}
              onChange={(projects) =>
                updateResume({
                  sections: { ...resume.sections, projects },
                })
              }
            />

            <CertificationsSection
              certifications={resume.sections.certifications}
              onChange={(certifications) =>
                updateResume({
                  sections: { ...resume.sections, certifications },
                })
              }
            />

            <AwardsSection
              awards={resume.sections.awards}
              onChange={(awards) =>
                updateResume({
                  sections: { ...resume.sections, awards },
                })
              }
            />

            <LanguagesSection
              languages={resume.sections.languages}
              onChange={(languages) =>
                updateResume({
                  sections: { ...resume.sections, languages },
                })
              }
            />

            <CustomSections
              customSections={resume.sections.custom}
              onChange={(custom) =>
                updateResume({
                  sections: { ...resume.sections, custom },
                })
              }
            />
          </div>
        ) : (
          <div className="p-6">
            <ResumePreview resume={resume} />
          </div>
        )}
      </div>
    </div>
  );
}

