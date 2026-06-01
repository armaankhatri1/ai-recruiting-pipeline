import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { extractTextFromPDF } from "@/lib/pdf-parser";
import claude from "@/lib/claude";
import resend from "@/lib/resend";
import { buildScoringPrompt, SCORE_THRESHOLD } from "@/prompts/resume-scorer";
import { ScoringBreakdown } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const linkedin_url = formData.get("linkedin_url") as string;
    const resumeFile = formData.get("resume") as File;

    if (!name || !email || !phone || !resumeFile) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (resumeFile.type !== "application/pdf") {
      return NextResponse.json({ error: "Resume must be a PDF" }, { status: 400 });
    }

    if (resumeFile.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "Resume must be under 5MB" }, { status: 400 });
    }

    // Upload resume to private Supabase Storage bucket
    const resumeBuffer = Buffer.from(await resumeFile.arrayBuffer());
    const resumePath = `resumes/${Date.now()}-${email.replace(/[^a-z0-9]/gi, "_")}.pdf`;

    const { error: uploadError } = await supabaseAdmin.storage
      .from("resumes")
      .upload(resumePath, resumeBuffer, { contentType: "application/pdf" });

    if (uploadError) throw uploadError;

    // Extract text from PDF
    const resumeText = await extractTextFromPDF(resumeBuffer);

    // Score resume with Claude
    const message = await claude.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: buildScoringPrompt(resumeText),
        },
      ],
    });

    const rawContent = message.content[0];
    if (rawContent.type !== "text") throw new Error("Unexpected Claude response type");

    let breakdown: ScoringBreakdown;
    try {
      breakdown = JSON.parse(rawContent.text);
    } catch {
      throw new Error("Failed to parse Claude scoring response");
    }

    // Save candidate to database
    const { data: candidate, error: dbError } = await supabaseAdmin
      .from("candidates")
      .insert({
        name,
        email,
        phone,
        linkedin_url,
        resume_path: resumePath,
        score: breakdown.overall_fit,
        summary: breakdown.reasoning,
        scoring_breakdown: breakdown,
        status: breakdown.overall_fit >= SCORE_THRESHOLD ? "advanced" : "rejected",
        email_sent: false,
      })
      .select()
      .single();

    if (dbError) throw dbError;

    // Send automated email based on score
    const isAdvanced = breakdown.overall_fit >= SCORE_THRESHOLD;
    const fromEmail = process.env.RESEND_FROM_EMAIL!;

    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: isAdvanced
        ? "Your Application — Next Steps"
        : "Thank you for applying",
      html: isAdvanced
        ? `<p>Hi ${name},</p><p>Thank you for applying! We were impressed with your background and would like to move forward. Our team will be in touch shortly to schedule a conversation.</p><p>Best,<br/>The Tudelü Team</p>`
        : `<p>Hi ${name},</p><p>Thank you for taking the time to apply. After reviewing your application, we've decided to move forward with other candidates whose experience more closely matches our current needs.</p><p>We appreciate your interest and wish you the best.</p><p>Best,<br/>The Tudelü Team</p>`,
    });

    // Mark email as sent
    await supabaseAdmin
      .from("candidates")
      .update({ email_sent: true })
      .eq("id", candidate.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Application error:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
