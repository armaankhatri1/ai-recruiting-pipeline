import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          AI Recruiting Pipeline
        </h1>
        <p className="text-gray-500 text-lg mb-10">
          Automated end-to-end sales hiring — sourcing, screening, and evaluation powered by AI.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/apply"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Apply for a Role
          </Link>
          <Link
            href="/dashboard"
            className="bg-white text-gray-700 px-6 py-3 rounded-lg font-medium border hover:bg-gray-50 transition-colors"
          >
            Recruiter Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
