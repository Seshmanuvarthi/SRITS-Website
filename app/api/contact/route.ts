import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      firstName, lastName, email, phone,
      subject, message,
      // get-quote fields
      services: selectedServices, budget, timeline, description,
      name, company,
    } = body;

    const recipientName = name || `${firstName || ""} ${lastName || ""}`.trim();
    const subjectLine = subject
      ? `Contact Form: ${subject}`
      : `Quote Request: ${(selectedServices as string[] | undefined)?.join(", ") || "General Enquiry"}`;

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #f97316; padding: 24px; border-radius: 12px 12px 0 0;">
          <h2 style="color: white; margin: 0;">New Enquiry — Sravan IT Solutions</h2>
        </div>
        <div style="background: #f8fafc; padding: 24px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0;">
          <table style="width: 100%; border-collapse: collapse;">
            ${recipientName ? `<tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: bold; color: #0f172a;">${recipientName}</td></tr>` : ""}
            ${company ? `<tr><td style="padding: 8px 0; color: #64748b;">Company</td><td style="padding: 8px 0; color: #0f172a;">${company}</td></tr>` : ""}
            ${email ? `<tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}">${email}</a></td></tr>` : ""}
            ${phone ? `<tr><td style="padding: 8px 0; color: #64748b;">Phone</td><td style="padding: 8px 0; color: #0f172a;">${phone}</td></tr>` : ""}
            ${subject ? `<tr><td style="padding: 8px 0; color: #64748b;">Subject</td><td style="padding: 8px 0; color: #0f172a;">${subject}</td></tr>` : ""}
            ${selectedServices?.length ? `<tr><td style="padding: 8px 0; color: #64748b; vertical-align: top;">Services</td><td style="padding: 8px 0; color: #0f172a;">${(selectedServices as string[]).join(", ")}</td></tr>` : ""}
            ${budget ? `<tr><td style="padding: 8px 0; color: #64748b;">Budget</td><td style="padding: 8px 0; color: #0f172a;">${budget}</td></tr>` : ""}
            ${timeline ? `<tr><td style="padding: 8px 0; color: #64748b;">Timeline</td><td style="padding: 8px 0; color: #0f172a;">${timeline}</td></tr>` : ""}
          </table>
          ${(message || description) ? `
          <div style="margin-top: 16px; padding: 16px; background: white; border-radius: 8px; border: 1px solid #e2e8f0;">
            <p style="color: #64748b; margin: 0 0 8px 0; font-size: 13px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px;">Message</p>
            <p style="color: #0f172a; margin: 0; line-height: 1.6;">${(message || description).replace(/\n/g, "<br>")}</p>
          </div>` : ""}
        </div>
      </div>
    `;

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Sravan IT Website" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || "sravantccc@gmail.com",
        replyTo: email,
        subject: subjectLine,
        html: htmlBody,
      });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ success: false, error: "Failed to process request" }, { status: 500 });
  }
}
