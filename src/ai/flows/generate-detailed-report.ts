'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a detailed report
 * summarizing address translations, page table configurations, and detected page faults.
 *
 * - generateDetailedReport - A function that triggers the report generation flow.
 * - GenerateDetailedReportInput - The input type for the generateDetailedReport function.
 * - GenerateDetailedReportOutput - The return type for the generateDetailedReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDetailedReportInputSchema = z.object({
  pageSize: z.number().describe('The size of a page in bytes (e.g., 512 or 1024).'),
  numFrames: z.number().describe('The number of physical frames available.'),
  pageTable: z
    .array(z.number())
    .describe(
      'An array representing the page table, where each element is the frame number or -1 if not loaded.'
    ),
  logicalAddresses: z
    .array(z.number())
    .describe('An array of logical addresses to translate.'),
  translationResults: z.array(
    z.object({
      logicalAddress: z.number(),
      pageNumber: z.number(),
      offset: z.number(),
      frameNumber: z.number().nullable(),
      physicalAddress: z.number().nullable(),
      status: z.string(),
    })
  ).
describe('Detailed results of the address translation process.'),
});
export type GenerateDetailedReportInput = z.infer<typeof GenerateDetailedReportInputSchema>;

const GenerateDetailedReportOutputSchema = z.object({
  report: z.string().describe('A detailed report summarizing the address translations.'),
});
export type GenerateDetailedReportOutput = z.infer<typeof GenerateDetailedReportOutputSchema>;

export async function generateDetailedReport(
  input: GenerateDetailedReportInput
): Promise<GenerateDetailedReportOutput> {
  return generateDetailedReportFlow(input);
}

const generateDetailedReportPrompt = ai.definePrompt({
  name: 'generateDetailedReportPrompt',
  input: {schema: GenerateDetailedReportInputSchema},
  output: {schema: GenerateDetailedReportOutputSchema},
  prompt: `You are an expert operating system engineer. Please generate a detailed report that summarizes the address translations based on the following information.

Page Size: {{{pageSize}}} bytes
Number of Frames: {{{numFrames}}}
Page Table: {{{pageTable}}}
Logical Addresses: {{{logicalAddresses}}}

Translation Results:
{{#each translationResults}}
  Logical Address: {{{logicalAddress}}}, Page Number: {{{pageNumber}}}, Offset: {{{offset}}}, Frame Number: {{#if frameNumber}}{{{frameNumber}}}{{else}}N/A{{/if}}, Physical Address: {{#if physicalAddress}}{{{physicalAddress}}}{{else}}N/A{{/if}}, Status: {{{status}}}
{{/each}}

Analyze the translation results, identify any page faults, and provide insights into potential memory management issues and possible solutions. The report should be well-organized and easy to understand for students learning about operating systems. Include a conclusion summarizing the findings.
`,
});

const generateDetailedReportFlow = ai.defineFlow(
  {
    name: 'generateDetailedReportFlow',
    inputSchema: GenerateDetailedReportInputSchema,
    outputSchema: GenerateDetailedReportOutputSchema,
  },
  async input => {
    const {output} = await generateDetailedReportPrompt(input);
    return output!;
  }
);
