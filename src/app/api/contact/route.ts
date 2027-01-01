import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const GOOGLE_SHEET_URL =
    process.env.GOOGLE_SHEET_URL ??
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL ??
    "https://script.google.com/macros/s/AKfycbwzqrUvEDejfHlgUCNRpvnARRrymCgUCOsQe8FtQwJI1pb5viqdHyPazRbgY8kORAY7/exec";

const ADMIN_EMAIL = process.env.GMAIL_USER ?? "matryxtechnology@gmail.com";
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function getLogoAttachment() {
    const logoPath = path.join(process.cwd(), "public", "logo-mark.png");
    if (fs.existsSync(logoPath)) {
        return {
            filename: "matryx-logo.png",
            path: logoPath,
            cid: "matryx-logo",
        };
    }
    return null;
}

async function sendDirectGmailEmails(payload: {
    time: string;
    projectType: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    consentGivenAt: string;
    noticeVersion: string;
    purpose: string;
    bonusTitle?: string;
    bonusSummaryText?: string;
    guideUrl?: string;
}) {
    if (!GMAIL_APP_PASSWORD) {
        return { usedSmtp: false, adminEmailSent: false, userEmailSent: false };
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: ADMIN_EMAIL,
            pass: GMAIL_APP_PASSWORD,
        },
    });

    const {
        time,
        projectType,
        name,
        email,
        phone,
        message,
        consentGivenAt,
        noticeVersion,
        purpose,
        bonusTitle,
        bonusSummaryText,
        guideUrl,
    } = payload;
    const isBlogBonus = purpose === "blog_resource_delivery" && Boolean(bonusTitle);
    const logoAttachment = getLogoAttachment();
    const attachments = logoAttachment ? [logoAttachment] : [];

    const logoBlockHtml = logoAttachment
        ? `<img src="cid:matryx-logo" alt="Matryx Technology" width="44" height="46" style="display:block;border:0;outline:none;text-decoration:none;background:#ffffff;padding:4px;border-radius:6px;" />`
        : "";

    // 1. Admin lead notification to matryxtechnology@gmail.com
    const adminMailPromise = transporter.sendMail({
        from: `"Matryx Technology" <${ADMIN_EMAIL}>`,
        to: ADMIN_EMAIL,
        replyTo: email,
        subject: `New Inquiry (${projectType}) — ${name}`,
        attachments,
        text: `New inquiry from Matryx Technology:\n\nTime: ${time}\nProject Type: ${projectType}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nConsent: ${consentGivenAt} (${noticeVersion}, ${purpose})\n\nMessage:\n${message}`,
        html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e5e5; border-radius: 10px; overflow: hidden; background: #ffffff;">
                <div style="background: #0a0a0a; color: #ffffff; padding: 18px 24px; border-bottom: 3px solid #ff6b00;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
                        <tr>
                            <td style="vertical-align: middle; width: 54px;">${logoBlockHtml}</td>
                            <td style="vertical-align: middle; padding-left: 12px;">
                                <div style="font-size: 16px; font-weight: 800; letter-spacing: 0.4px;">
                                    <span style="color: #ff6b00;">MATRYX</span> TECHNOLOGY
                                </div>
                                <div style="font-size: 11px; color: #a1a1aa; text-transform: uppercase; letter-spacing: 1px; margin-top: 2px;">
                                    New Website Lead
                                </div>
                            </td>
                        </tr>
                    </table>
                </div>
                <div style="padding: 24px; color: #111111; line-height: 1.6; font-size: 14px;">
                    <p style="margin: 0 0 10px;"><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
                    <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
                    <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
                    <p style="margin: 0 0 8px;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>
                    <p style="margin: 0 0 8px;"><strong>Time (IST):</strong> ${escapeHtml(time)}</p>
                    <p style="margin: 0 0 16px; font-size: 12px; color: #52525b;"><strong>Consent Proof:</strong> ${escapeHtml(consentGivenAt)} · ${escapeHtml(noticeVersion)} · ${escapeHtml(purpose)}</p>
                    <div style="background: #f9fafb; border: 1px solid #e5e7eb; padding: 14px; border-radius: 6px;">
                        <strong style="display: block; margin-bottom: 6px;">Message:</strong>
                        <div style="white-space: pre-wrap;">${escapeHtml(message)}</div>
                    </div>
                </div>
            </div>
        `,
    });

    // 2. Branded confirmation auto-reply to the user from matryxtechnology@gmail.com
    const userMailPromise = transporter.sendMail({
        from: `"Matryx Technology" <${ADMIN_EMAIL}>`,
        to: email,
        replyTo: ADMIN_EMAIL,
        subject: isBlogBonus
            ? `${bonusTitle} — Requested Guide Bonus (Matryx Technology)`
            : "We received your inquiry — Matryx Technology",
        attachments,
        text: isBlogBonus
            ? `Hi ${name},\n\n` +
              `Here is the requested resource summary from Matryx Technology:\n\n` +
              `${bonusTitle}\n` +
              `${guideUrl ? `Full Guide: ${guideUrl}\n\n` : "\n"}` +
              `${bonusSummaryText ?? message}\n\n` +
              `Need help applying this to your website or workflow? Reply to this email or WhatsApp +91 9137857420.\n\n` +
              `Best regards,\nNashit Ansari\nFounder, Matryx Technology\nhttps://www.matryxtechnology.com`
            : `Hi ${name},\n\n` +
              `Thank you for contacting Matryx Technology!\n` +
              `Your inquiry has been submitted successfully and our team will contact you soon (usually within 24 hours).\n\n` +
              `Your Submitted Inquiry:\n` +
              `- Topic: ${projectType}\n` +
              `- Message: ${message}\n\n` +
              `What Happens Next:\n` +
              `1. We review your project requirements.\n` +
              `2. We reply with scope, timeline, and pricing options.\n` +
              `3. If helpful, we hop on a quick discovery call.\n\n` +
              `What We Build:\n` +
              `Websites · SaaS Products · Mobile Apps (Kotlin, Flutter, React Native) · AI Automation · SEO & GEO\n\n` +
              `Direct Contact:\n` +
              `- Sales & Quotes: sales@matryxtechnology.com\n` +
              `- General Inquiries: contact@matryxtechnology.com\n` +
              `- Direct (Nashit): nashit@matryxtechnology.com\n` +
              `- Phone / WhatsApp: +91 9137857420\n` +
              `- Base: Mumbai, India (Working Worldwide)\n` +
              `- Website: https://www.matryxtechnology.com\n\n` +
              `Best regards,\n` +
              `Nashit Ansari\n` +
              `Founder, Matryx Technology`,
        html: `
            <div style="background: #f5f5f5; padding: 24px 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;">
                <div style="max-width: 600px; margin: 0 auto; border: 1px solid #e5e5e5; border-radius: 10px; overflow: hidden; background: #ffffff;">
                    <!-- Branded Header with Logo -->
                    <div style="background: #0a0a0a; color: #ffffff; padding: 22px 24px; border-bottom: 4px solid #ff6b00;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
                            <tr>
                                <td style="vertical-align: middle; width: 54px;">${logoBlockHtml}</td>
                                <td style="vertical-align: middle; padding-left: 14px;">
                                    <div style="font-size: 20px; font-weight: 900; letter-spacing: -0.3px; line-height: 1.1;">
                                        <span style="color: #ff6b00;">MATRYX</span> <span style="color: #ffffff;">TECHNOLOGY</span>
                                    </div>
                                    <div style="font-size: 11px; color: #d4d4d8; margin-top: 3px;">
                                        Web · Mobile Apps · SaaS · AI Automation · SEO &amp; GEO
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </div>

                    <!-- Main Message -->
                    <div style="padding: 28px 24px; color: #111111; line-height: 1.65; font-size: 14px;">
                        <h2 style="margin: 0 0 10px; font-size: 21px; font-weight: 800; color: #0a0a0a;">
                            ${isBlogBonus ? `Hi ${escapeHtml(name)}, here is your requested resource!` : `Hi ${escapeHtml(name)}, we received your inquiry!`}
                        </h2>
                        <p style="margin: 0 0 16px; color: #3f3f46;">
                            ${isBlogBonus
                                ? `Thank you for reading <strong>Matryx Technology</strong>. Below is your requested summary checklist${guideUrl ? ` alongside the link to <a href="${escapeHtml(guideUrl)}" style="color:#ff6b00;font-weight:600;">the full online guide</a>` : ""}.`
                                : `Thank you for reaching out to <strong>Matryx Technology</strong>. Your message has been submitted successfully, and we will contact you soon (typically within <strong>24 hours</strong>).`}
                        </p>

                        <!-- Inquiry Summary Box -->
                        <div style="background: #fafafa; border: 1px solid #e4e4e7; border-left: 4px solid #ff6b00; padding: 14px 16px; margin: 18px 0; border-radius: 6px;">
                            <div style="font-size: 11px; font-weight: 700; color: #ff6b00; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 6px;">
                                ${isBlogBonus ? `Resource: ${escapeHtml(bonusTitle ?? projectType)}` : `Topic: ${escapeHtml(projectType)}`}
                            </div>
                            <div style="color: #18181b; white-space: pre-wrap; font-size: 13.5px;">${escapeHtml(isBlogBonus ? (bonusSummaryText ?? message) : message)}</div>
                        </div>

                        <!-- What Happens Next -->
                        <div style="margin: 22px 0; padding: 16px; background: #ffffff; border: 1px solid #e4e4e7; border-radius: 8px;">
                            <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: #0a0a0a; margin-bottom: 10px;">
                                What Happens Next
                            </div>
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width: 100%; font-size: 13px; color: #3f3f46;">
                                <tr>
                                    <td style="padding: 4px 0;"><strong style="color: #ff6b00;">01.</strong> We review your idea and goals.</td>
                                </tr>
                                <tr>
                                    <td style="padding: 4px 0;"><strong style="color: #ff6b00;">02.</strong> We reply with a clear plan, timeline, and pricing estimate.</td>
                                </tr>
                                <tr>
                                    <td style="padding: 4px 0;"><strong style="color: #ff6b00;">03.</strong> If needed, we schedule a quick call to finalize details.</td>
                                </tr>
                            </table>
                        </div>

                        <!-- Common Info / Services -->
                        <div style="margin: 20px 0; padding-top: 16px; border-top: 1px solid #e4e4e7; font-size: 13px; color: #52525b;">
                            <strong style="color: #0a0a0a; display: block; margin-bottom: 6px;">How We Help Businesses Worldwide:</strong>
                            Custom Websites · SaaS Products &amp; MVPs · Mobile Apps (Kotlin, Flutter, React Native) · AI Workflow Automation · SEO &amp; GEO
                        </div>

                        <!-- Direct Contact Info -->
                        <div style="background: #fafafa; border: 1px solid #e4e4e7; border-radius: 8px; padding: 14px 16px; font-size: 13px; color: #27272a;">
                            <div style="font-weight: 700; color: #0a0a0a; margin-bottom: 6px;">Need to share extra details or links?</div>
                            <div>Reply directly to this email or reach us anytime:</div>
                            <div style="margin-top: 8px;">
                                <strong>Sales &amp; Quotes:</strong> <a href="mailto:sales@matryxtechnology.com" style="color: #ff6b00; text-decoration: none;">sales@matryxtechnology.com</a><br />
                                <strong>General Inquiries:</strong> <a href="mailto:contact@matryxtechnology.com" style="color: #ff6b00; text-decoration: none;">contact@matryxtechnology.com</a><br />
                                <strong>Direct (Nashit):</strong> <a href="mailto:nashit@matryxtechnology.com" style="color: #ff6b00; text-decoration: none;">nashit@matryxtechnology.com</a><br />
                                <strong>Phone / WhatsApp:</strong> +91 9137857420<br />
                                <strong>Location:</strong> Mumbai, India (Working Worldwide)<br />
                                <strong>Website:</strong> <a href="https://www.matryxtechnology.com" style="color: #ff6b00; text-decoration: none;">matryxtechnology.com</a>
                            </div>
                        </div>

                        <p style="margin: 22px 0 0; color: #18181b;">
                            Best regards,<br />
                            <strong>Nashit Ansari</strong><br />
                            <span style="color: #71717a; font-size: 13px;">Founder, Matryx Technology</span>
                        </p>
                    </div>

                    <!-- Footer Strip -->
                    <div style="background: #fafafa; border-top: 1px solid #e4e4e7; padding: 14px 24px; font-size: 11px; color: #71717a; text-align: center;">
                        © 2027 Matryx Technology · <a href="https://www.matryxtechnology.com" style="color: #52525b; text-decoration: none;">Website</a> · <a href="https://www.instagram.com/matryx_technology?igsh=MWJzM3V4c2F2Z21xOQ==" style="color: #52525b; text-decoration: none;">Instagram</a> · <a href="https://www.youtube.com/@matryxtechnologyofficial" style="color: #52525b; text-decoration: none;">YouTube</a> · <a href="https://clutch.co/profile/matryx-technology" style="color: #52525b; text-decoration: none;">Clutch</a> · <a href="https://www.linkedin.com/in/ansari-mohd-nashit-mohd-naseem-82217a372" style="color: #52525b; text-decoration: none;">LinkedIn</a> · <a href="https://x.com/Nashit_Matryx" style="color: #52525b; text-decoration: none;">X</a>
                    </div>
                </div>
            </div>
        `,
    });

    await Promise.all([adminMailPromise, userMailPromise]);
    return { usedSmtp: true, adminEmailSent: true, userEmailSent: true };
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const name = typeof body.name === "string" ? body.name.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim() : "";
        const phone = typeof body.phone === "string" ? body.phone.trim() : "N/A";
        const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
        const country = typeof body.country === "string" ? body.country.trim() : "";
        const budget = typeof body.budget === "string" ? body.budget.trim() : "";
        const qualificationPrefix = [
            country ? `Country: ${country}` : "",
            budget ? `Budget: ${budget}` : "",
        ]
            .filter(Boolean)
            .join(" | ");
        const message = qualificationPrefix && rawMessage
            ? `[${qualificationPrefix}]\n\n${rawMessage}`
            : rawMessage;
        const projectType =
            typeof body.projectType === "string" ? body.projectType.trim() : "General";
        const time =
            typeof body.time === "string"
                ? body.time
                : new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
        const consentGivenAt =
            typeof body.consentGivenAt === "string" && body.consentGivenAt.trim()
                ? body.consentGivenAt.trim()
                : new Date().toISOString();
        const noticeVersion =
            typeof body.noticeVersion === "string" && body.noticeVersion.trim()
                ? body.noticeVersion.trim()
                : "2026-12-v1";
        const purpose =
            typeof body.purpose === "string" && body.purpose.trim()
                ? body.purpose.trim()
                : "project_inquiry_response";
        const bonusTitle = typeof body.bonusTitle === "string" ? body.bonusTitle.trim() : undefined;
        const bonusSummaryText =
            typeof body.bonusSummaryText === "string" ? body.bonusSummaryText.trim() : undefined;
        const guideUrl = typeof body.guideUrl === "string" ? body.guideUrl.trim() : undefined;

        if (!name || !email || !message) {
            return NextResponse.json(
                { status: "error", message: "Name, email, and message are required." },
                { status: 400 }
            );
        }

        const smtpActive = Boolean(GMAIL_APP_PASSWORD);

        const sheetPromise = fetch(GOOGLE_SHEET_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            redirect: "follow",
            body: JSON.stringify({
                time,
                projectType,
                name,
                email,
                phone: phone || "N/A",
                message,
                consentGivenAt,
                noticeVersion,
                purpose,
                skipEmail: smtpActive,
            }),
        }).then(async (upstream) => {
            const contentType = upstream.headers.get("content-type") || "";
            const rawText = await upstream.text();

            if (!upstream.ok) {
                throw new Error(`Apps Script HTTP ${upstream.status}`);
            }

            if (!contentType.includes("application/json")) {
                throw new Error(
                    "Google Apps Script returned HTML instead of JSON. Ensure Web App access is set to 'Anyone' and redeployed as a New version."
                );
            }

            const parsed = JSON.parse(rawText);
            if (parsed.status === "error") {
                throw new Error(parsed.message || "Apps Script error");
            }
            return parsed;
        });

        if (smtpActive) {
            const [, smtpResult] = await Promise.all([
                sheetPromise,
                sendDirectGmailEmails({
                    time,
                    projectType,
                    name,
                    email,
                    phone: phone || "N/A",
                    message,
                    consentGivenAt,
                    noticeVersion,
                    purpose,
                    bonusTitle,
                    bonusSummaryText,
                    guideUrl,
                }),
            ]);

            return NextResponse.json({
                status: "success",
                ...smtpResult,
            });
        }

        const parsed = await sheetPromise;

        if (!parsed.userEmailSent || !parsed.adminEmailSent) {
            console.warn(
                "[Contact API] Apps Script saved the row, but email flags were not true:",
                parsed
            );
        }

        return NextResponse.json({
            status: "success",
            adminEmailSent: Boolean(parsed.adminEmailSent),
            userEmailSent: Boolean(parsed.userEmailSent),
            mailError: parsed.mailError,
        });
    } catch (error) {
        return NextResponse.json(
            {
                status: "error",
                message: error instanceof Error ? error.message : "Failed to submit inquiry",
            },
            { status: 500 }
        );
    }
}
