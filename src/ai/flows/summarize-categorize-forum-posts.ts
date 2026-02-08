'use server';
/**
 * @fileOverview Summarizes and categorizes forum posts.
 *
 * - summarizeCategorizeForumPosts - A function that summarizes and categorizes forum posts.
 * - SummarizeCategorizeForumPostsInput - The input type for the summarizeCategorizeForumPosts function.
 * - SummarizeCategorizeForumPostsOutput - The return type for the summarizeCategorizeForumPosts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCategorizeForumPostsInputSchema = z.object({
  post: z.string().describe('The content of the forum post.'),
});
export type SummarizeCategorizeForumPostsInput = z.infer<typeof SummarizeCategorizeForumPostsInputSchema>;

const SummarizeCategorizeForumPostsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the forum post.'),
  category: z.string().describe('The category that the forum post belongs to.'),
});
export type SummarizeCategorizeForumPostsOutput = z.infer<typeof SummarizeCategorizeForumPostsOutputSchema>;

export async function summarizeCategorizeForumPosts(input: SummarizeCategorizeForumPostsInput): Promise<SummarizeCategorizeForumPostsOutput> {
  return summarizeCategorizeForumPostsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCategorizeForumPostsPrompt',
  input: {schema: SummarizeCategorizeForumPostsInputSchema},
  output: {schema: SummarizeCategorizeForumPostsOutputSchema},
  prompt: `You are an AI assistant that summarizes and categorizes forum posts.

  Given the following forum post, provide a concise summary and determine the most relevant category.

  Post: {{{post}}}

  Summary:
  Category: `,
});

const summarizeCategorizeForumPostsFlow = ai.defineFlow(
  {
    name: 'summarizeCategorizeForumPostsFlow',
    inputSchema: SummarizeCategorizeForumPostsInputSchema,
    outputSchema: SummarizeCategorizeForumPostsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
