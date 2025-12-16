'use client';

import { CustomSection } from '@/types';

interface CustomSectionsProps {
  customSections: CustomSection[];
  onChange: (customSections: CustomSection[]) => void;
}

export default function CustomSections({
  customSections,
  onChange,
}: CustomSectionsProps) {
  const addCustomSection = () => {
    const newSection: CustomSection = {
      title: '',
      items: [],
    };
    onChange([...customSections, newSection]);
  };

  const updateSection = (index: number, updates: Partial<CustomSection>) => {
    const updated = [...customSections];
    updated[index] = { ...updated[index], ...updates };
    onChange(updated);
  };

  const removeSection = (index: number) => {
    onChange(customSections.filter((_, i) => i !== index));
  };

  const addItem = (sectionIndex: number) => {
    const updated = [...customSections];
    updated[sectionIndex].items.push('');
    onChange(updated);
  };

  const updateItem = (
    sectionIndex: number,
    itemIndex: number,
    value: string
  ) => {
    const updated = [...customSections];
    updated[sectionIndex].items[itemIndex] = value;
    onChange(updated);
  };

  const removeItem = (sectionIndex: number, itemIndex: number) => {
    const updated = [...customSections];
    updated[sectionIndex].items = updated[sectionIndex].items.filter(
      (_, i) => i !== itemIndex
    );
    onChange(updated);
  };

  return (
    <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Custom Sections</h2>
        <button
          onClick={addCustomSection}
          className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Custom Section
        </button>
      </div>

      <div className="space-y-4">
        {customSections.map((section, sectionIndex) => (
          <div
            key={sectionIndex}
            className="rounded-md border border-gray-200 p-4"
          >
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Section Title *
              </label>
              <input
                type="text"
                value={section.title}
                onChange={(e) =>
                  updateSection(sectionIndex, { title: e.target.value })
                }
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                required
              />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700">
                  Items
                </label>
                <button
                  onClick={() => addItem(sectionIndex)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  + Add Item
                </button>
              </div>
              <div className="space-y-2">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) =>
                        updateItem(sectionIndex, itemIndex, e.target.value)
                      }
                      placeholder="Enter item"
                      className="block flex-1 rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                    />
                    <button
                      onClick={() => removeItem(sectionIndex, itemIndex)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() => removeSection(sectionIndex)}
              className="mt-2 text-sm text-red-600 hover:text-red-800"
            >
              Remove Section
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

