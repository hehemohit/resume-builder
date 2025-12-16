'use client';

import { Certification } from '@/types';

interface CertificationsSectionProps {
  certifications: Certification[];
  onChange: (certifications: Certification[]) => void;
}

export default function CertificationsSection({
  certifications,
  onChange,
}: CertificationsSectionProps) {
  const addCertification = () => {
    const newCert: Certification = {
      name: '',
      issuer: '',
      issueDate: '',
    };
    onChange([...certifications, newCert]);
  };

  const updateCertification = (
    index: number,
    updates: Partial<Certification>
  ) => {
    const updated = [...certifications];
    updated[index] = { ...updated[index], ...updates };
    onChange(updated);
  };

  const removeCertification = (index: number) => {
    onChange(certifications.filter((_, i) => i !== index));
  };

  return (
    <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Certifications</h2>
        <button
          onClick={addCertification}
          className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Certification
        </button>
      </div>

      <div className="space-y-4">
        {certifications.map((cert, index) => (
          <div key={index} className="rounded-md border border-gray-200 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Certification Name *
                </label>
                <input
                  type="text"
                  value={cert.name}
                  onChange={(e) =>
                    updateCertification(index, { name: e.target.value })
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
                  value={cert.issuer}
                  onChange={(e) =>
                    updateCertification(index, { issuer: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Issue Date *
                </label>
                <input
                  type="text"
                  value={cert.issueDate}
                  onChange={(e) =>
                    updateCertification(index, { issueDate: e.target.value })
                  }
                  placeholder="e.g., January 2024"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Expiry Date
                </label>
                <input
                  type="text"
                  value={cert.expiryDate || ''}
                  onChange={(e) =>
                    updateCertification(index, { expiryDate: e.target.value })
                  }
                  placeholder="e.g., January 2027"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Credential ID
                </label>
                <input
                  type="text"
                  value={cert.credentialId || ''}
                  onChange={(e) =>
                    updateCertification(index, { credentialId: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  URL
                </label>
                <input
                  type="url"
                  value={cert.url || ''}
                  onChange={(e) =>
                    updateCertification(index, { url: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                />
              </div>
            </div>
            <button
              onClick={() => removeCertification(index)}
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

