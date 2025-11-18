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
  historicalSalesData: z.string().describe('Datos históricos de ventas, cada línea debe contener `mes: número, ventas: número`.'),
});
export type PredictFutureSalesInput = z.infer<typeof PredictFutureSalesInputSchema>;

const PredictFutureSalesOutputSchema = z.object({
  salesPrediction: z
    .string()
    .describe('Ventas predichas por mes, cada línea debe contener `mes: número, ventas: número`.'),
  summary: z.string().describe('Resumen de la tendencia de ventas.'),
});
export type PredictFutureSalesOutput = z.infer<typeof PredictFutureSalesOutputSchema>;

export async function predictFutureSales(input: PredictFutureSalesInput): Promise<PredictFutureSalesOutput> {
  return predictFutureSalesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictFutureSalesPrompt',
  input: {schema: PredictFutureSalesInputSchema},
  output: {schema: PredictFutureSalesOutputSchema},
  prompt: `Eres un analista de ventas experto. Por favor, analiza los siguientes datos históricos de ventas y predice las ventas futuras por mes. También proporciona un resumen de la tendencia de ventas.

Datos Históricos de Ventas:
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
