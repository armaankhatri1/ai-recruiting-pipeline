export type CandidateStatus = "pending" | "reviewing" | "advanced" | "rejected";

export interface Candidate {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  linkedin_url: string;
  resume_path: string;
  score: number | null;
  summary: string | null;
  scoring_breakdown: ScoringBreakdown | null;
  status: CandidateStatus;
  email_sent: boolean;
}

export interface ScoringBreakdown {
  sales_experience: number;
  communication_clarity: number;
  relevant_skills: number;
  career_trajectory: number;
  overall_fit: number;
  reasoning: string;
}

export interface ApplicationFormData {
  name: string;
  email: string;
  phone: string;
  linkedin_url: string;
  resume: File;
}
