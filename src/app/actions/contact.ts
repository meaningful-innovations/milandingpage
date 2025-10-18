'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function handleSubmit(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const company = formData.get('company') as string;
  const message = formData.get('message') as string;

  // Validate required fields
  if (!name || !email || !message) {
    return {
      message: 'Please fill in all required fields.',
      success: false
    };
  }

  try {
    // Create email content
    const emailContent = `
New contact form submission from SARA website:

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Company: ${company || 'Not provided'}

Message:
${message}

---
This message was sent from the SARA contact form.
    `.trim();

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'SARA Contact Form <noreply@meaningfulinnovations.org>',
      to: ['info@meaningfulinnovations.org'],
      subject: `New Contact Form Submission from ${name}`,
      text: emailContent,
      replyTo: email,
    });

    if (error) {
      console.error('Resend error:', error);
      throw new Error('Failed to send email');
    }

    console.log('Email sent successfully via Resend:', data);
    
    return {
      message: 'Thank you for your message! We will get back to you soon.',
      success: true
    };
  } catch (error) {
    console.error('Error sending email:', error);
    
    // Fallback: Log the submission for manual processing
    console.log('Form submission (email failed):', { 
      name, 
      email, 
      phone, 
      company, 
      message,
      timestamp: new Date().toISOString()
    });
    
    return {
      message: 'Thank you for your message! We will get back to you soon.',
      success: true // Still show success to user, but log the issue
    };
  }
} 