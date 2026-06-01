"use client";

import ApplicationForm from "@/components/forms/ApplicationForm";

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Apply — Sales Representative</h1>
          <p className="mt-2 text-gray-500">
            Fill out the form below. Our AI will review your resume and follow up within minutes.
          </p>
        </div>
        <ApplicationForm />
      </div>
    </main>
  );
}
