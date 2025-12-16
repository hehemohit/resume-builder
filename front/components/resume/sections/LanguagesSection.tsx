'use client';

import { Language } from '@/types';

interface LanguagesSectionProps {
  languages: Language[];
  onChange: (languages: Language[]) => void;
}

export default function LanguagesSection({
  languages,
  onChange,
}: LanguagesSectionProps) {
  const addLanguage = () => {
    const newLang: Language = {
      name: '',
      proficiency: 'fluent',
    };
    onChange([...languages, newLang]);
  };

  const updateLanguage = (index: number, updates: Partial<Language>) => {
    const updated = [...languages];
    updated[index] = { ...updated[index], ...updates };
    onChange(updated);
  };

  const removeLanguage = (index: number) => {
    onChange(languages.filter((_, i) => i !== index));
  };

  return (
    <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Languages</h2>
        <button
          onClick={addLanguage}
          className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Language
        </button>
      </div>

      <div className="space-y-4">
        {languages.map((lang, index) => (
          <div key={index} className="rounded-md border border-gray-200 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Language *
                </label>
                <input
                  type="text"
                  value={lang.name}
                  onChange={(e) =>
                    updateLanguage(index, { name: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Proficiency *
                </label>
                <select
                  value={lang.proficiency}
                  onChange={(e) =>
                    updateLanguage(index, {
                      proficiency: e.target.value as Language['proficiency'],
                    })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                >
                  <option value="native">Native</option>
                  <option value="fluent">Fluent</option>
                  <option value="conversational">Conversational</option>
                  <option value="basic">Basic</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => removeLanguage(index)}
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

