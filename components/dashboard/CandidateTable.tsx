"use client";

import Link from "next/link";
import { Candidate } from "@/types";
import ScoreBadge from "./ScoreBadge";

const statusColors: Record<Candidate["status"], string> = {
  pending: "bg-gray-100 text-gray-600",
  reviewing: "bg-blue-100 text-blue-700",
  advanced: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

interface Props {
  candidates: Candidate[];
  secret: string;
}

export default function CandidateTable({ candidates, secret }: Props) {
  if (candidates.length === 0) {
    return <p className="text-gray-400 text-sm">No candidates yet.</p>;
  }

  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="text-left px-6 py-3 text-gray-500 font-medium">Name</th>
            <th className="text-left px-6 py-3 text-gray-500 font-medium">Email</th>
            <th className="text-left px-6 py-3 text-gray-500 font-medium">Score</th>
            <th className="text-left px-6 py-3 text-gray-500 font-medium">Status</th>
            <th className="text-left px-6 py-3 text-gray-500 font-medium">Applied</th>
            <th className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {candidates.map((c) => (
            <tr key={c.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 font-medium text-gray-900">{c.name}</td>
              <td className="px-6 py-4 text-gray-500">{c.email}</td>
              <td className="px-6 py-4">
                <ScoreBadge score={c.score ?? 0} />
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[c.status]}`}>
                  {c.status}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-400">
                {new Date(c.created_at).toLocaleDateString()}
              </td>
              <td className="px-6 py-4">
                <Link
                  href={`/dashboard/${c.id}?s=${secret}`}
                  className="text-blue-600 hover:underline text-xs font-medium"
                >
                  View →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
