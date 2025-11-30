'use server';
/**
 * @fileOverview A flow to send a contact email.
 *
 * - sendContactEmail - A function that sends an email with contact form data.
 * - ContactFormInput - The input type for the sendContactEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ContactFormInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message.'),
  email: z.string().describe('The email of the person sending the message.'),
  message: z.string().describe('The message content.'),
});
export type ContactFormInput = z.infer<typeof ContactFormInputSchema>;

// This is a placeholder for a real email sending service.
// In a production application, you would replace this with an actual email client
// like Nodemailer, SendGrid, or another email API service.
async function sendEmail(to: string, subject: string, body: string) {
  console.log('------- EMAIL SENT -------');
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log('Body:');
  console.log(body);
  console.log('--------------------------');
  // In a real implementation, the code to send the email would be here.
  // For now, we'll just resolve a promise to simulate success.
  return Promise.resolve();
}


const sendContactEmailFlow = ai.defineFlow(
  {
    name: 'sendContactEmailFlow',
    inputSchema: ContactFormInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    const to = 'sharmashyama1988@gmail.com';
    const subject = `New message from ${input.name} via your portfolio`;
    const body = `
      You have received a new message from your portfolio contact form.

      Name: ${input.name}
      Email: ${input.email}

      Message:
      ${input.message}
    `;

    await sendEmail(to, subject, body);
  }
);

export async function sendContactEmail(input: ContactFormInput): Promise<void> {
    return sendContactEmailFlow(input);
}
