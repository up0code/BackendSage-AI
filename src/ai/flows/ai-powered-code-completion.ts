'use server';
/**
 * @fileOverview Provides AI-powered code completion suggestions for the interactive code editor.
 *
 * - aiPoweredCodeCompletion - A function that generates code completion suggestions.
 * - AIPoweredCodeCompletionInput - The input type for the aiPoweredCodeCompletion function.
 * - AIPoweredCodeCompletionOutput - The return type for the aiPoweredCodeCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredCodeCompletionInputSchema = z.object({
  codePrefix: z.string().describe('The existing code prefix to complete.'),
  language: z.string().describe('The programming language of the code.'),
});
export type AIPoweredCodeCompletionInput = z.infer<typeof AIPoweredCodeCompletionInputSchema>;

const AIPoweredCodeCompletionOutputSchema = z.object({
  completedCode: z.string().describe('The AI-suggested code completion.'),
});
export type AIPoweredCodeCompletionOutput = z.infer<typeof AIPoweredCodeCompletionOutputSchema>;

export async function aiPoweredCodeCompletion(input: AIPoweredCodeCompletionInput): Promise<AIPoweredCodeCompletionOutput> {
  return aiPoweredCodeCompletionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredCodeCompletionPrompt',
  input: {schema: AIPoweredCodeCompletionInputSchema},
  output: {schema: AIPoweredCodeCompletionOutputSchema},
  prompt: `You are an AI code completion assistant for an interactive code editor.

  Given the following code prefix and programming language, suggest a code snippet to complete the code.

  Language: {{language}}
  Code Prefix: {{codePrefix}}

  Respond with only the code, do not include any other explanation.
  `,
});

const aiPoweredCodeCompletionFlow = ai.defineFlow(
  {
    name: 'aiPoweredCodeCompletionFlow',
    inputSchema: AIPoweredCodeCompletionInputSchema,
    outputSchema: AIPoweredCodeCompletionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
