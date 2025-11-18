// PredictFutureSales flow
'use server';
/**
 * @fileOverview Predicts future sales per month based on historical data using generative AI.
 *
 * - predictFutureSales - A function that handles the sales prediction process.
 * - PredictFutureSalesInput - The input type for the predictFutureSales function.
 * - PredictFutureSalesOutput - The return type for the predictFutureSales function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictFutureSalesInputSchema = z.object({
  historicalSalesData: z.string().describe('Historical sales data, each line should contains `month: number, sales: number`.'),
});
export type PredictFutureSalesInput = z.infer<typeof PredictFutureSalesInputSchema>;

const PredictFutureSalesOutputSchema = z.object({
  salesPrediction: z
    .string()
    .describe('Predicted sales per month, each line should contains `month: number, sales: number`.'),
  summary: z.string().describe('Summary of sales trend.'),
});
export type PredictFutureSalesOutput = z.infer<typeof PredictFutureSalesOutputSchema>;

export async function predictFutureSales(input: PredictFutureSalesInput): Promise<PredictFutureSalesOutput> {
  return predictFutureSalesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictFutureSalesPrompt',
  input: {schema: PredictFutureSalesInputSchema},
  output: {schema: PredictFutureSalesOutputSchema},
  prompt: `You are an expert sales analyst. Please analyze the following historical sales data and predict future sales per month. Also provide a summary of sales trend.

Historical Sales Data:
{{historicalSalesData}}`,
});

const predictFutureSalesFlow = ai.defineFlow(
  {
    name: 'predictFutureSalesFlow',
    inputSchema: PredictFutureSalesInputSchema,
    outputSchema: PredictFutureSalesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
