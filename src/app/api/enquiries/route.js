import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/components";
import {
  buildDatasheetSections,
  enquirySubmissionSchema,
} from "@/lib/enquirySchema";
import {
  TechnicalEnquiryEmail,
  buildTechnicalEnquiryPlainText,
} from "@/emails/TechnicalEnquiryEmail";

function isLocalSiteUrl(url) {
  const trimmed = (url || "").trim().toLowerCase();
  return (
    !trimmed ||
    !trimmed.startsWith("https://") ||
    trimmed.includes("localhost") ||
    trimmed.includes("127.0.0.1")
  );
}

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();

  if (!apiKey || !fromEmail || !toEmail) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured on the server. Set RESEND_API_KEY, ENQUIRY_FROM_EMAIL, and ENQUIRY_TO_EMAIL.",
      },
      { status: 503 },
    );
  }

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = enquirySubmissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues?.[0];
    return NextResponse.json(
      { error: firstIssue?.message || "Please check all required enquiry fields." },
      { status: 400 },
    );
  }

  const enquiry = parsed.data;
  const datasheetSections = buildDatasheetSections(enquiry);
  const submittedAt = new Date().toISOString();
  const subjectParts = [
    "New Technical Enquiry:",
    enquiry.enquiryType,
    "—",
    enquiry.companyName,
  ];
  if (enquiry.enquiryNo) {
    subjectParts.push(`(Ref: ${enquiry.enquiryNo})`);
  }

  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    const useInlineBanner = isLocalSiteUrl(siteUrl);
    let inlineAttachments;
    let bannerSrc;

    if (useInlineBanner) {
      const bannerPath = path.join(
        process.cwd(),
        "public",
        "email",
        "sealforge-portfolio-banner.jpg",
      );
      const bannerBuffer = await fs.readFile(bannerPath);
      bannerSrc = "cid:sealforge-banner";
      inlineAttachments = [
        {
          filename: "sealforge-portfolio-banner.jpg",
          content: bannerBuffer,
          contentId: "sealforge-banner",
          contentType: "image/jpeg",
        },
      ];
    }

    const html = await render(
      TechnicalEnquiryEmail({
        enquiry,
        datasheetSections,
        submittedAt,
        siteUrl,
        bannerSrc,
      }),
    );

    const text = buildTechnicalEnquiryPlainText({
      enquiry,
      datasheetSections,
      submittedAt,
    });

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: enquiry.workEmail,
      subject: subjectParts.join(" "),
      html,
      text,
      ...(inlineAttachments ? { attachments: inlineAttachments } : {}),
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to deliver enquiry email." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, id: data?.id || null }, { status: 200 });
  } catch (err) {
    console.error("Enquiry send error:", err);
    return NextResponse.json(
      { error: err?.message || "Unexpected server error while sending enquiry." },
      { status: 500 },
    );
  }
}
