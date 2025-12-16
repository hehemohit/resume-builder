'use client';

import { Award } from '@/types';

interface AwardsSectionProps {
  awards: Award[];
  onChange: (awards: Award[]) => void;
}

export default function AwardsSection({
  awards,
  onChange,
}: AwardsSectionProps) {
  const addAward = () => {
    const newAward: Award = {
      title: '',
      issuer: '',
      date: '',
    };
    onChange([...awards, newAward]);
  };

  const updateAward = (index: number, updates: Partial<Award>) => {
    const updated = [...awards];
    updated[index] = { ...updated[index], ...updates };
    onChange(updated);
  };

  const removeAward = (index: number) => {
    onChange(awards.filter((_, i) => i !== index));
  };

  return (
    <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Awards</h2>
        <button
          onClick={addAward}
          className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Award
        </button>
      </div>

      <div className="space-y-4">
        {awards.map((award, index) => (
          <div key={index} className="rounded-md border border-gray-200 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Award Title *
                </label>
                <input
                  type="text"
                  value={award.title}
                  onChange={(e) =>
                    updateAward(index, { title: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Issuer *
                </label>
                <input
                  type="text"
                  value={award.issuer}
                  onChange={(e) =>
                    updateAward(index, { issuer: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Date *
                </label>
                <input
                  type="text"
                  value={award.date}
                  onChange={(e) => updateAward(index, { date: e.target.value })}
                  placeholder="e.g., 2024"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <input
                  type="text"
                  value={award.description || ''}
                  onChange={(e) =>
                    updateAward(index, { description: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                />
              </div>
            </div>
            <button
              onClick={() => removeAward(index)}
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

