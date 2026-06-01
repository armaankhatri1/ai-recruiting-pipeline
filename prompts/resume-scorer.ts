export const SCORE_THRESHOLD = 6; // candidates at or above this score get advanced

export function buildScoringPrompt(resumeText: string): string {
  return `You are an expert sales recruiter evaluating a resume for an entry-level B2B sales representative position.

Evaluate the following resume and return a JSON object with this exact structure:
{
  "sales_experience": <1-10>,
  "communication_clarity": <1-10>,
  "relevant_skills": <1-10>,
  "career_trajectory": <1-10>,
  "overall_fit": <1-10>,
  "reasoning": "<2-3 sentence summary of strengths and weaknesses>"
}

Scoring criteria:
- sales_experience: Past sales roles, quota attainment, revenue numbers, cold calling/outreach experience
- communication_clarity: How clearly and professionally the resume is written
- relevant_skills: CRM tools (Salesforce, HubSpot), outreach tools, LinkedIn, email prospecting
- career_trajectory: Growth over time, consistency, upward movement
- overall_fit: Holistic assessment for an entry-level B2B sales role

Important:
- Be strict but fair. Reserve 9-10 for exceptional candidates.
- Base scores only on what is written — do not assume or infer unlisted experience.
- Return ONLY the JSON object. No markdown, no extra text.

Resume:
---
${resumeText}
---`;
}
