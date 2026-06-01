"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Candidate } from "@/types";
import ScoreBadge from "@/components/dashboard/ScoreBadge";

export default function CandidateDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const secret = searchParams.get("s") || "";

  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/candidates/${id}`, {
        headers: { Authorization: `Bearer ${secret}` },
      });
      if (res.ok) setCandidate(await res.json());
      setLoading(false);
    }
    if (id) load();
  }, [id, secret]);

  async function updateStatus(status: string) {
    await fetch(`/api/candidates/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secret}`,
      },
      body: JSON.stringify({ status }),
    });
    setCandidate((prev) => prev ? { ...prev, status: status as Candidate["status"] } : prev);
  }

  if (loading) return <main className="min-h-screen bg-gray-50 flex items-center justify-center"><p className="text-gray-400">Loading...</p></main>;
  if (!candidate) return <main className="min-h-screen bg-gray-50 flex items-center justify-center"><p className="text-gray-400">Candidate not found.</p></main>;

  const b = candidate.scoring_breakdown;

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => router.back()} className="text-sm text-blue-600 hover:underline mb-6 block">
          ← Back to pipeline
        </button>

        <div className="bg-white rounded-xl border shadow-sm p-8 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{candidate.name}</h1>
              <p className="text-gray-500 mt-1">{candidate.email} · {candidate.phone}</p>
              {candidate.linkedin_url && (
                <a href={candidate.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm hover:underline mt-1 block">
                  LinkedIn Profile
                </a>
              )}
            </div>
            <ScoreBadge score={candidate.score ?? 0} />
          </div>

          <div className="mt-6 border-t pt-6">
            <h2 className="font-semibold text-gray-800 mb-2">AI Summary</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{candidate.summary}</p>
          </div>
        </div>

        {b && (
          <div className="bg-white rounded-xl border shadow-sm p-8 mb-6">
            <h2 className="font-semibold text-gray-800 mb-4">Score Breakdown</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Sales Experience", value: b.sales_experience },
                { label: "Communication Clarity", value: b.communication_clarity },
                { label: "Relevant Skills", value: b.relevant_skills },
                { label: "Career Trajectory", value: b.career_trajectory },
                { label: "Overall Fit", value: b.overall_fit },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3">
                  <span className="text-sm text-gray-600">{label}</span>
                  <span className="font-bold text-gray-900">{value}/10</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl border shadow-sm p-8">
          <h2 className="font-semibold text-gray-800 mb-4">Update Status</h2>
          <div className="flex gap-3 flex-wrap">
            {(["pending", "reviewing", "advanced", "rejected"] as const).map((s) => (
              <button
                key={s}
                onClick={() => updateStatus(s)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  candidate.status === s
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
                }`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
