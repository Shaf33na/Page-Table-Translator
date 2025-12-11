"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ListChecks } from "lucide-react";
import type { TranslationResult } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TranslationResultsProps {
  results: TranslationResult[];
}

export function TranslationResults({ results }: TranslationResultsProps) {
  const getStatusVariant = (status: string) => {
    if (status.includes("Fault")) return "destructive";
    if (status === "OK") return "default";
    return "secondary";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <ListChecks className="h-6 w-6" />
          <CardTitle>Translation Results</CardTitle>
        </div>
        <CardDescription>
          The outcome of translating logical to physical addresses.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {results.length === 0 ? (
          <div className="text-center text-muted-foreground py-10">
            <p>Results will be displayed here after translation.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Logical Addr</TableHead>
                <TableHead>Page #</TableHead>
                <TableHead>Offset</TableHead>
                <TableHead>Frame #</TableHead>
                <TableHead>Physical Addr</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((result, index) => (
                <TableRow key={index}>
                  <TableCell className="font-code">{result.logicalAddress}</TableCell>
                  <TableCell className="font-code">{result.pageNumber ?? "-"}</TableCell>
                  <TableCell className="font-code">{result.offset ?? "-"}</TableCell>
                  <TableCell className="font-code">{result.frameNumber ?? "-"}</TableCell>
                  <TableCell className="font-code">{result.physicalAddress ?? "-"}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getStatusVariant(result.status)}>
                      {result.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
