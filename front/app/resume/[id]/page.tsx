'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import ResumeBuilder from '@/components/resume/ResumeBuilder';
import { resumeAPI } from '@/lib/api';
import { Resume } from '@/types';

export default function EditResumePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchResume();
  }, [id]);

  const fetchResume = async () => {
    try {
      const response = await resumeAPI.getOne(id);
      setResume(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load resume');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = (updatedResume: Resume) => {
    setResume(updatedResume);
  };

  const handleSave = async () => {
    if (!resume) return;
    setSaving(true);
    try {
      await resumeAPI.update(id, resume);
      // Show success message
      alert('Resume saved successfully!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to save resume');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
            <p className="mt-4 text-gray-600">Loading resume...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (error || !resume) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="rounded-md bg-red-50 p-4">
              <p className="text-sm text-red-800">
                {error || 'Resume not found'}
              </p>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <div className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-900">{resume.title}</h1>
              <button
                onClick={() => router.push('/dashboard')}
                className="rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        </div>
        <ResumeBuilder
          resume={resume}
          onUpdate={handleUpdate}
          onSave={handleSave}
        />
      </div>
    </ProtectedRoute>
  );
}

