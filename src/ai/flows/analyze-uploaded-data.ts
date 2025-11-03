'use server';

/**
 * @fileOverview Summarizes data from an uploaded link using an AI-powered tool.
 *
 * - analyzeUploadedData - A function that handles the data summarization process.
 * - AnalyzeUploadedDataInput - The input type for the analyzeUploadedData function.
 * - AnalyzeUploadedDataOutput - The return type for the analyzeUploadedData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUploadedDataInputSchema = z.object({
  dataLink: z.string().describe('A link containing the data to be summarized.'),
});
export type AnalyzeUploadedDataInput = z.infer<typeof AnalyzeUploadedDataInputSchema>;

const AnalyzeUploadedDataOutputSchema = z.object({
  summary: z.string().describe('A summary of the data from the uploaded link.'),
});
export type AnalyzeUploadedDataOutput = z.infer<typeof AnalyzeUploadedDataOutputSchema>;

export async function analyzeUploadedData(input: AnalyzeUploadedDataInput): Promise<AnalyzeUploadedDataOutput> {
  return analyzeUploadedDataFlow(input);
}

const summarizeDataPrompt = ai.definePrompt({
  name: 'summarizeDataPrompt',
  input: {schema: AnalyzeUploadedDataInputSchema},
  output: {schema: AnalyzeUploadedDataOutputSchema},
  prompt: `You are an AI-powered data analysis tool. Please summarize the data from the following link: {{{dataLink}}}`,
});

const analyzeUploadedDataFlow = ai.defineFlow(
  {
    name: 'analyzeUploadedDataFlow',
    inputSchema: AnalyzeUploadedDataInputSchema,
    outputSchema: AnalyzeUploadedDataOutputSchema,
  },
  async input => {
    const {output} = await summarizeDataPrompt(input);
    return output!;
  }
);
