'use client';

import { Resume } from '@/types';

interface ResumePreviewProps {
  resume: Resume;
}

export default function ResumePreview({ resume }: ResumePreviewProps) {
  const { personalInfo, sections } = resume;

  return (
    <div className="mx-auto max-w-4xl rounded-lg border border-gray-300 bg-white p-8 shadow-lg">
      {/* Header */}
      <div className="mb-6 border-b border-gray-300 pb-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          {personalInfo.fullName}
        </h1>
        <div className="mt-2 space-x-4 text-sm text-gray-600">
          <span>{personalInfo.email}</span>
          <span>•</span>
          <span>{personalInfo.phone}</span>
          {personalInfo.address && (
            <>
              <span>•</span>
              <span>{personalInfo.address}</span>
            </>
          )}
        </div>
        <div className="mt-2 flex justify-center gap-4 text-sm">
          {personalInfo.linkedin && (
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              LinkedIn
            </a>
          )}
          {personalInfo.github && (
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              GitHub
            </a>
          )}
          {personalInfo.website && (
            <a
              href={personalInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Website
            </a>
          )}
        </div>
      </div>

      {/* Experience */}
      {sections.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 border-b border-gray-200 pb-1 text-xl font-bold text-gray-900">
            Experience
          </h2>
          {sections.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                  <p className="text-gray-700">{exp.company}</p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate || ''}
                </div>
              </div>
              {exp.location && (
                <p className="text-sm text-gray-600">{exp.location}</p>
              )}
              {exp.description.length > 0 && (
                <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
                  {exp.description.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {sections.education.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 border-b border-gray-200 pb-1 text-xl font-bold text-gray-900">
            Education
          </h2>
          {sections.education.map((edu, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                  <p className="text-gray-700">{edu.institution}</p>
                  {edu.fieldOfStudy && (
                    <p className="text-sm text-gray-600">{edu.fieldOfStudy}</p>
                  )}
                </div>
                <div className="text-right text-sm text-gray-600">
                  {edu.startDate} - {edu.current ? 'Present' : edu.endDate || ''}
                </div>
              </div>
              {edu.gpa && (
                <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>
              )}
              {edu.description && (
                <p className="mt-1 text-sm text-gray-700">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {sections.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 border-b border-gray-200 pb-1 text-xl font-bold text-gray-900">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {sections.skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700"
              >
                {skill.name}
                {skill.level && ` (${skill.level})`}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {sections.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 border-b border-gray-200 pb-1 text-xl font-bold text-gray-900">
            Projects
          </h2>
          {sections.projects.map((project, index) => (
            <div key={index} className="mb-4">
              <h3 className="font-semibold text-gray-900">{project.name}</h3>
              <p className="text-sm text-gray-700">{project.description}</p>
              {project.technologies && project.technologies.length > 0 && (
                <p className="mt-1 text-sm text-gray-600">
                  Technologies: {project.technologies.join(', ')}
                </p>
              )}
              <div className="mt-1 flex gap-4 text-sm">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {sections.certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 border-b border-gray-200 pb-1 text-xl font-bold text-gray-900">
            Certifications
          </h2>
          {sections.certifications.map((cert, index) => (
            <div key={index} className="mb-2">
              <h3 className="font-semibold text-gray-900">{cert.name}</h3>
              <p className="text-sm text-gray-700">
                {cert.issuer} • {cert.issueDate}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Awards */}
      {sections.awards.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 border-b border-gray-200 pb-1 text-xl font-bold text-gray-900">
            Awards
          </h2>
          {sections.awards.map((award, index) => (
            <div key={index} className="mb-2">
              <h3 className="font-semibold text-gray-900">{award.title}</h3>
              <p className="text-sm text-gray-700">
                {award.issuer} • {award.date}
              </p>
              {award.description && (
                <p className="text-sm text-gray-600">{award.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {sections.languages.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-3 border-b border-gray-200 pb-1 text-xl font-bold text-gray-900">
            Languages
          </h2>
          <div className="flex flex-wrap gap-2">
            {sections.languages.map((lang, index) => (
              <span
                key={index}
                className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700"
              >
                {lang.name} ({lang.proficiency})
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Custom Sections */}
      {sections.custom.map((section, index) => (
        <div key={index} className="mb-6">
          <h2 className="mb-3 border-b border-gray-200 pb-1 text-xl font-bold text-gray-900">
            {section.title}
          </h2>
          <ul className="list-disc pl-5 text-sm text-gray-700">
            {section.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

