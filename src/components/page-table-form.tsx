"use client";

import { useForm, useFieldArray, type UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Settings, Cpu, MemoryStick, FileDigit, Hash } from "lucide-react";
import type { FormValues } from "@/app/page";

const MAX_PAGES = 8;

interface PageTableFormProps {
  form: UseFormReturn<FormValues>;
  onSubmit: (values: FormValues) => void;
}

export function PageTableForm({ form, onSubmit }: PageTableFormProps) {
  const { fields, update } = useFieldArray({
    control: form.control,
    name: "pageTable",
  });

  const { watch, formState: { isSubmitting } } = form;
  const numFrames = watch("numFrames");
  const pageSize = watch("pageSize");
  const maxLogicalAddress = parseInt(pageSize, 10) * MAX_PAGES;

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Settings className="h-6 w-6" />
          <CardTitle>Simulation Setup</CardTitle>
        </div>
        <CardDescription>
          Configure the memory parameters and enter logical addresses to translate.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="pageSize"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="flex items-center gap-2"><Cpu className="h-4 w-4" />Page Size</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="512" />
                          </FormControl>
                          <FormLabel className="font-normal">512 bytes</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="1024" />
                          </FormControl>
                          <FormLabel className="font-normal">1 KB (1024 bytes)</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="numFrames"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><MemoryStick className="h-4 w-4" />Physical Frames: {field.value}</FormLabel>
                    <FormControl>
                      <Slider
                        min={4}
                        max={6}
                        step={1}
                        onValueChange={(value) => field.onChange(value[0])}
                        defaultValue={[field.value]}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            
            <div>
              <FormLabel className="flex items-center gap-2 mb-4"><FileDigit className="h-4 w-4" />Page Table Mapping</FormLabel>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-4">
                {fields.map((field, index) => (
                  <FormField
                    key={field.id}
                    control={form.control}
                    name={`pageTable.${index}`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs">Page {index}</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} onChange={event => field.onChange(event.target.value === '' ? '' : +event.target.value)} placeholder="Frame" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
               <FormMessage>{form.formState.errors.pageTable?.message}</FormMessage>
            </div>

            <FormField
              control={form.control}
              name="logicalAddresses"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><Hash className="h-4 w-4" />Logical Addresses</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Enter up to 10 addresses, separated by spaces, commas, or new lines."
                      rows={5}
                      className="font-code"
                    />
                  </FormControl>
                  <FormDescription>
                    Max logical address: {maxLogicalAddress - 1}.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Translating..." : "Translate Addresses"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
