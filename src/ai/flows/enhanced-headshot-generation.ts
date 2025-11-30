'use server';
/**
 * @fileOverview An AI agent that enhances headshots based on user prompts.
 *
 * - enhanceHeadshot - A function that enhances a headshot based on user prompts.
 * - EnhanceHeadshotInput - The input type for the enhanceHeadshot function.
 * - EnhanceHeadshotOutput - The return type for the enhanceHeadshot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceHeadshotInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo to be enhanced, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
  prompt: z
    .string()
    .describe(
      'A text prompt describing how the headshot should be enhanced.'
    ),
});
export type EnhanceHeadshotInput = z.infer<typeof EnhanceHeadshotInputSchema>;

const EnhanceHeadshotOutputSchema = z.object({
  enhancedHeadshotDataUri: z
    .string()
    .describe('The enhanced headshot as a data URI.'),
});
export type EnhanceHeadshotOutput = z.infer<typeof EnhanceHeadshotOutputSchema>;

export async function enhanceHeadshot(
  input: EnhanceHeadshotInput
): Promise<EnhanceHeadshotOutput> {
  return enhanceHeadshotFlow(input);
}

const enhanceHeadshotPrompt = ai.definePrompt({
  name: 'enhanceHeadshotPrompt',
  input: {schema: EnhanceHeadshotInputSchema},
  output: {schema: EnhanceHeadshotOutputSchema},
  prompt: [
    {
      media: {url: '{{photoDataUri}}'},
    },
    {
      text: 'Enhance the provided headshot as digital art based on the following prompt: {{{prompt}}}',
    },
  ],
  model: 'googleai/gemini-2.5-flash-image-preview',
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
});

const enhanceHeadshotFlow = ai.defineFlow(
  {
    name: 'enhanceHeadshotFlow',
    inputSchema: EnhanceHeadshotInputSchema,
    outputSchema: EnhanceHeadshotOutputSchema,
  },
  async input => {
    const {media} = await enhanceHeadshotPrompt(input);
    return {enhancedHeadshotDataUri: media!.url!};
  }
);
