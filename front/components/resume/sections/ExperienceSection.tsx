'use client';

import { Experience } from '@/types';

interface ExperienceSectionProps {
  experience: Experience[];
  onChange: (experience: Experience[]) => void;
}

export default function ExperienceSection({
  experience,
  onChange,
}: ExperienceSectionProps) {
  const addExperience = () => {
    const newExp: Experience = {
      company: '',
      position: '',
      startDate: '',
      current: false,
      description: [],
    };
    onChange([...experience, newExp]);
  };

  const updateExperience = (index: number, updates: Partial<Experience>) => {
    const updated = [...experience];
    updated[index] = { ...updated[index], ...updates };
    onChange(updated);
  };

  const removeExperience = (index: number) => {
    onChange(experience.filter((_, i) => i !== index));
  };

  const addBulletPoint = (index: number) => {
    const updated = [...experience];
    updated[index].description.push('');
    onChange(updated);
  };

  const updateBulletPoint = (
    expIndex: number,
    bulletIndex: number,
    value: string
  ) => {
    const updated = [...experience];
    updated[expIndex].description[bulletIndex] = value;
    onChange(updated);
  };

  const removeBulletPoint = (expIndex: number, bulletIndex: number) => {
    const updated = [...experience];
    updated[expIndex].description = updated[expIndex].description.filter(
      (_, i) => i !== bulletIndex
    );
    onChange(updated);
  };

  return (
    <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Work Experience</h2>
        <button
          onClick={addExperience}
          className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Experience
        </button>
      </div>

      <div className="space-y-4">
        {experience.map((exp, index) => (
          <div key={index} className="rounded-md border border-gray-200 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Company *
                </label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) =>
                    updateExperience(index, { company: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Position *
                </label>
                <input
                  type="text"
                  value={exp.position}
                  onChange={(e) =>
                    updateExperience(index, { position: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  value={exp.location || ''}
                  onChange={(e) =>
                    updateExperience(index, { location: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Start Date *
                </label>
                <input
                  type="text"
                  value={exp.startDate}
                  onChange={(e) =>
                    updateExperience(index, { startDate: e.target.value })
                  }
                  placeholder="e.g., August 2025"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  End Date
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={exp.endDate || ''}
                    onChange={(e) =>
                      updateExperience(index, { endDate: e.target.value })
                    }
                    placeholder="e.g., Present"
                    disabled={exp.current}
                    className="block flex-1 rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 disabled:bg-gray-100 sm:text-sm"
                  />
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) =>
                        updateExperience(index, { current: e.target.checked })
                      }
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Current</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <button
                  onClick={() => addBulletPoint(index)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  + Add Bullet
                </button>
              </div>
              <div className="space-y-2">
                {exp.description.map((bullet, bulletIndex) => (
                  <div key={bulletIndex} className="flex gap-2">
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) =>
                        updateBulletPoint(index, bulletIndex, e.target.value)
                      }
                      placeholder="Enter bullet point"
                      className="block flex-1 rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                    />
                    <button
                      onClick={() => removeBulletPoint(index, bulletIndex)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => removeExperience(index)}
              className="mt-2 text-sm text-red-600 hover:text-red-800"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

