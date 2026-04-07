import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { name, email, phone, countryCode, service, message } = await req.json();

    // 1. Validate credentials aren't placeholders
    const isPlaceholder = 
      process.env.SMTP_USER === 'your-email@gmail.com' || 
      process.env.SMTP_PASS === 'your-app-password';

    if (isPlaceholder) {
      return NextResponse.json(
        { message: 'Contact system is not yet configured with real SMTP credentials. Please check your .env file.' },
        { status: 400 }
      );
    }

    // 2. Create a transporter using environment variables
    // These should be defined in .env.local
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE !== 'false', // Default to true unless explicitly 'false'
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      timeout: 10000, // 10 second timeout
    } as any);

    // 2. Define the email options
    const mailOptions = {
      from: `"Celestial Editorial" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER,
      subject: `New Divine Inquiry: ${service} from ${name}`,
      text: `
        New session inquiry received:
        
        Name: ${name}
        Email: ${email}
        Phone: ${countryCode} ${phone}
        Service: ${service}
        
        Message:
        ${message}
      `,
      html: `
        <div style="font-family: 'Georgia', serif; color: #2d2d2d; padding: 20px; border: 1px solid #732993;">
          <h2 style="color: #732993;">New Divine Inquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${countryCode} ${phone}</p>
          <p><strong>Service:</strong> ${service}</p>
          <hr style="border: 0; border-top: 1px solid #c9a84c; margin: 20px 0;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    };

    // 3. Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error: any) {
    console.error('NodeMailer Error:', error);
    return NextResponse.json(
      { message: 'Failed to send email', error: error.message },
      { status: 500 }
    );
  }
}
