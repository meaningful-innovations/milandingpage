'use server';

export async function handleSubmit(prevState: any, formData: FormData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  // Here you would typically:
  // 1. Validate the input
  // 2. Send an email using a service like SendGrid, AWS SES, etc.
  // 3. Store in a database if needed
  // 4. Return success/error state

  console.log('Form submission:', { name, email, message });
  
  // For now, we'll just return a success message
  return {
    message: 'Thank you for your message. We will get back to you soon!',
    success: true
  };
} 