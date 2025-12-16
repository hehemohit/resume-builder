import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Build Your Perfect Resume
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          Create multiple resume versions tailored for different companies.
          Customize, save, and export your resumes with ease.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/register"
            className="rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Get started
          </Link>
          <Link
            href="/login"
            className="text-base font-semibold leading-7 text-gray-900 hover:text-gray-700"
          >
            Sign in <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
