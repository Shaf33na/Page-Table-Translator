"use server";

import { generateDetailedReport } from "@/ai/flows/generate-detailed-report";
import type { GenerateDetailedReportInput, GenerateDetailedReportOutput } from "@/ai/flows/generate-detailed-report";

export async function generateReportAction(
  input: GenerateDetailedReportInput
): Promise<GenerateDetailedReportOutput> {
  try {
    const output = await generateDetailedReport(input);
    return output;
  } catch (error) {
    console.error("Error generating report:", error);
    return { report: "An error occurred while generating the report. Please check the console for more details." };
  }
}
