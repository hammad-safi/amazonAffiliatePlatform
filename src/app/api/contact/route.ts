import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function escapeHtml(str: string) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body || {};

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const to = process.env.CONTACT_TO_EMAIL || user;

    if (!user || !pass) {
      console.warn('EMAIL_USER or EMAIL_PASS not configured — skipping email send.');
      return NextResponse.json({ ok: true, info: 'Email credentials not configured; email not sent in this environment.' });
    }

    const html = `
      <h2>New contact from Segma Electronics</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
    `;

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user,
        pass,
      },
    });

    await transporter.sendMail({
      from: `"Segma Electronics" <${user}>`,
      to,
      replyTo: email,
      subject: `New Contact: ${subject}`,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('Contact route error:', err);
    return NextResponse.json({ error: err?.message || 'Server error' }, { status: 500 });
  }
}
