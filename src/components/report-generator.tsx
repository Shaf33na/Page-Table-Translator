"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wand2, Loader2 } from "lucide-react";

interface ReportGeneratorProps {
  onGenerate: () => void;
  report: string | null;
  isLoading: boolean;
}

export function ReportGenerator({ onGenerate, report, isLoading }: ReportGeneratorProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Wand2 className="h-6 w-6 text-primary" />
                <CardTitle>AI-Powered Analysis</CardTitle>
            </div>
            <Button onClick={onGenerate} disabled={isLoading}>
                {isLoading ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                </>
                ) : (
                "Generate Detailed Report"
                )}
            </Button>
        </div>
        <CardDescription>
          Get an in-depth analysis of the memory translation, including page faults and potential optimizations.
        </CardDescription>
      </CardHeader>
      {(isLoading || report) && (
        <CardContent>
            {isLoading && !report ? (
                <div className="flex items-center justify-center py-10 text-muted-foreground">
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    <p>The AI is analyzing the results. This may take a moment...</p>
                </div>
            ) : (
                report && (
                    <div className="p-4 bg-background rounded-md border">
                        <pre className="font-code text-sm whitespace-pre-wrap break-words">
                            {report}
                        </pre>
                    </div>
                )
            )}
        </CardContent>
      )}
    </Card>
  );
}
