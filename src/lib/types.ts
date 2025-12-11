export type TranslationResult = {
  logicalAddress: number;
  pageNumber: number | null;
  offset: number | null;
  frameNumber: number | null;
  physicalAddress: number | null;
  status: string;
};
