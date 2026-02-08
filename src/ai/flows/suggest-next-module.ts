'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting the next learning module to a user based on their progress.
 *
 * The flow takes the user's current progress as input and returns a suggestion for the next module to study.
 *
 * @interface SuggestNextModuleInput - The input type for the suggestNextModule function.
 * @interface SuggestNextModuleOutput - The output type for the suggestNextModule function.
 * @function suggestNextModule - A function that calls the suggestNextModuleFlow and returns the module suggestion.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNextModuleInputSchema = z.object({
  currentModule: z.string().describe('The title of the module the user is currently on, or has just completed.'),
  progressPercentage: z.number().min(0).max(100).describe('The users progress through the current module, as a percentage.'),
  performanceSummary: z.string().describe('A short summary of the users performance in the current module.'),
});

export type SuggestNextModuleInput = z.infer<typeof SuggestNextModuleInputSchema>;

const SuggestNextModuleOutputSchema = z.object({
  suggestedModule: z.string().describe('The title of the next module the user should study.'),
  reason: z.string().describe('A short explanation of why this module is being suggested.'),
});

export type SuggestNextModuleOutput = z.infer<typeof SuggestNextModuleOutputSchema>;

export async function suggestNextModule(input: SuggestNextModuleInput): Promise<SuggestNextModuleOutput> {
  return suggestNextModuleFlow(input);
}

const suggestNextModulePrompt = ai.definePrompt({
  name: 'suggestNextModulePrompt',
  input: {schema: SuggestNextModuleInputSchema},
  output: {schema: SuggestNextModuleOutputSchema},
  prompt: `You are an AI learning path suggester. Given the users current module, progress, and performance, suggest the next module they should study.

Current Module: {{{currentModule}}}
Progress Percentage: {{{progressPercentage}}}
Performance Summary: {{{performanceSummary}}}

Consider these modules:
- Backend Fundamentals
- Node.js & Express
- Databases

Suggest the next module and provide a short reason:

{{json suggestedModule}}
`,
});

const suggestNextModuleFlow = ai.defineFlow(
  {
    name: 'suggestNextModuleFlow',
    inputSchema: SuggestNextModuleInputSchema,
    outputSchema: SuggestNextModuleOutputSchema,
  },
  async input => {
    const {output} = await suggestNextModulePrompt(input);
    return output!;
  }
);
