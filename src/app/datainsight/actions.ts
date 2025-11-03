'use server';

import { analyzeUploadedData, AnalyzeUploadedDataInput } from '@/ai/flows/analyze-uploaded-data';
import { z } from 'zod';

const formSchema = z.object({
  dataLink: z.string().url({ message: 'Please enter a valid URL.' }),
});

export async function getAnalysis(prevState: any, formData: FormData) {
  const validatedFields = formSchema.safeParse({
    dataLink: formData.get('dataLink'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed.',
      errors: validatedFields.error.flatten().fieldErrors,
      summary: '',
    };
  }

  try {
    const input: AnalyzeUploadedDataInput = { dataLink: validatedFields.data.dataLink };
    const result = await analyzeUploadedData(input);

    return {
      message: 'Success',
      summary: result.summary,
      errors: null,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred during analysis.',
      summary: '',
      errors: null,
    };
  }
}
