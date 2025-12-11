"use client";

import React, { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PageTableForm } from "@/components/page-table-form";
import { TranslationResults } from "@/components/translation-results";
import { ReportGenerator } from "@/components/report-generator";
import { PageTableSimIcon } from "@/components/icons";
import type { TranslationResult } from "@/lib/types";
import type { GenerateDetailedReportInput } from "@/ai/flows/generate-detailed-report";
import { generateReportAction } from "@/lib/actions";

const MAX_PAGES = 8;

const formSchema = z
  .object({
    pageSize: z.enum(["512", "1024"]),
    numFrames: z.number().min(4).max(6),
    pageTable: z.array(z.number()).length(MAX_PAGES),
    logicalAddresses: z.string().trim().min(1, "Please enter at least one logical address."),
  })
  .refine(
    (data) => {
      const addresses = data.logicalAddresses
        .split(/[\s,]+/)
        .filter(Boolean)
        .map(Number);
      return addresses.length <= 10;
    },
    {
      message: "You can enter a maximum of 10 logical addresses.",
      path: ["logicalAddresses"],
    }
  )
  .refine(
    (data) => {
      const { numFrames, pageTable } = data;
      return pageTable.every((frame) => frame < numFrames || frame === -1);
    },
    {
      message: "Frame number in page table cannot exceed the total number of frames.",
      path: ["pageTable"],
    }
  );

export type FormValues = z.infer<typeof formSchema>;

export default function Home() {
  const [translationResults, setTranslationResults] = useState<TranslationResult[]>([]);
  const [report, setReport] = useState<string | null>(null);
  const [isReportLoading, startReportTransition] = useTransition();
  const [latestRun, setLatestRun] = useState<GenerateDetailedReportInput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pageSize: "1024",
      numFrames: 4,
      pageTable: Array(MAX_PAGES).fill(-1),
      logicalAddresses: "",
    },
  });

  const { watch } = form;
  const watchedNumFrames = watch("numFrames");

  const handleTranslate = (values: FormValues) => {
    const { pageSize, pageTable, logicalAddresses } = values;
    const size = parseInt(pageSize, 10);
    const addresses = logicalAddresses.split(/[\s,]+/).filter(Boolean).map(Number);

    const results: TranslationResult[] = addresses.map((la) => {
      if (isNaN(la) || la < 0) {
        return {
          logicalAddress: la,
          pageNumber: null,
          offset: null,
          frameNumber: null,
          physicalAddress: null,
          status: "Invalid Address",
        };
      }
      
      const maxLogicalAddress = size * MAX_PAGES;
      if (la >= maxLogicalAddress) {
        return {
          logicalAddress: la,
          pageNumber: null,
          offset: null,
          frameNumber: null,
          physicalAddress: null,
          status: `Out of Range (Max: ${maxLogicalAddress-1})`,
        }
      }

      const pageNumber = Math.floor(la / size);
      const offset = la % size;
      const frameNumber = pageTable[pageNumber];

      if (frameNumber === -1) {
        return {
          logicalAddress: la,
          pageNumber,
          offset,
          frameNumber,
          physicalAddress: null,
          status: "Page Fault",
        };
      }

      const physicalAddress = frameNumber * size + offset;
      return {
        logicalAddress: la,
        pageNumber,
        offset,
        frameNumber,
        physicalAddress,
        status: "OK",
      };
    });

    setTranslationResults(results);
    const runData = { ...values, numFrames: watchedNumFrames, logicalAddresses: addresses, translationResults: results, pageSize: size };
    setLatestRun(runData);
    setReport(null); // Clear previous report
  };

  const handleGenerateReport = () => {
    if (!latestRun) return;
    startReportTransition(async () => {
      const result = await generateReportAction(latestRun);
      if (result.report) {
        setReport(result.report);
      } else {
        // Handle error case, e.g., show a toast notification
        console.error("Failed to generate report.");
      }
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <PageTableSimIcon className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold tracking-tight text-foreground">
                PageTblSim
              </h1>
            </div>
            <div className="text-sm text-muted-foreground">
              By M.N.F.SHAFEENA
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2">
            <PageTableForm form={form} onSubmit={handleTranslate} />
          </div>

          <div className="lg:col-span-3 space-y-8">
            <TranslationResults results={translationResults} />
            {translationResults.length > 0 && (
              <ReportGenerator
                onGenerate={handleGenerateReport}
                report={report}
                isLoading={isReportLoading}
              />
            )}
          </div>
        </div>
      </main>
      
      <footer className="py-4 text-center text-sm text-muted-foreground border-t">
        Operating Systems Mini Project - 721436949
      </footer>
    </div>
  );
}
