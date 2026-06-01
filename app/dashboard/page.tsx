"use client";

import { useEffect, useState } from "react";
import CandidateTable from "@/components/dashboard/CandidateTable";
import { Candidate } from "@/types";

export default function DashboardPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [secret, setSecret] = useState("");
  const [authed, setAuthed] = useState(false);

  async function load(s: string) {
    try {
      const res = await fetch("/api/candidates", {
        headers: { Authorization: `Bearer ${s}` },
      });
      if (res.status === 401) { setError("Invalid password"); return; }
      const data = await res.json();
      setCandidates(data);
      setAuthed(true);
    } catch {
      setError("Failed to load candidates");
    } finally {
      setLoading(false);
    }
  }

  if (!authed) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-sm border w-full max-w-sm">
          <h1 className="text-xl font-bold text-gray-900 mb-6">Recruiter Login</h1>
          <input
            type="password"
            placeholder="Dashboard password"
            className="w-full border rounded-lg px-4 py-2 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load(secret)}
          />
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <button
            onClick={() => load(secret)}
            className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            Enter
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Candidate Pipeline</h1>
          <p className="text-gray-500 mt-1">{candidates.length} total applicants</p>
        </div>
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : (
          <CandidateTable candidates={candidates} secret={secret} />
        )}
      </div>
    </main>
  );
}
