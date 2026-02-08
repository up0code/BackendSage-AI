'use server';

/**
 * @fileOverview A personalized code feedback AI agent.
 *
 * - getPersonalizedCodeFeedback - A function that provides personalized code feedback.
 * - PersonalizedCodeFeedbackInput - The input type for the getPersonalizedCodeFeedback function.
 * - PersonalizedCodeFeedbackOutput - The return type for the getPersonalizedCodeFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCodeFeedbackInputSchema = z.object({
  code: z.string().describe('The code to provide feedback on.'),
  language: z.string().describe('The programming language of the code.'),
  userLevel: z.string().describe('The experience level of the user (e.g., beginner, intermediate, advanced).'),
});
export type PersonalizedCodeFeedbackInput = z.infer<typeof PersonalizedCodeFeedbackInputSchema>;

const PersonalizedCodeFeedbackOutputSchema = z.object({
  feedback: z.string().describe('Personalized feedback on the code, including suggestions for improvement.'),
});
export type PersonalizedCodeFeedbackOutput = z.infer<typeof PersonalizedCodeFeedbackOutputSchema>;

export async function getPersonalizedCodeFeedback(input: PersonalizedCodeFeedbackInput): Promise<PersonalizedCodeFeedbackOutput> {
  return personalizedCodeFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCodeFeedbackPrompt',
  input: {schema: PersonalizedCodeFeedbackInputSchema},
  output: {schema: PersonalizedCodeFeedbackOutputSchema},
  prompt: `You are an AI code reviewer that provides personalized feedback on code.

You should provide feedback tailored to the user's experience level, suggesting improvements to code quality, efficiency, and style.

Language: {{language}}
User Level: {{userLevel}}
Code:
${'```'}{{language}}
{{{code}}}
${'```'}

Feedback:
`,
});

const personalizedCodeFeedbackFlow = ai.defineFlow(
  {
    name: 'personalizedCodeFeedbackFlow',
    inputSchema: PersonalizedCodeFeedbackInputSchema,
    outputSchema: PersonalizedCodeFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
