'use server';

/**
 * @fileOverview Inventory optimization flow that suggests optimal inventory levels based on sales predictions.
 *
 * - optimizeInventoryLevels - A function that suggests optimal inventory levels.
 * - OptimizeInventoryLevelsInput - The input type for the optimizeInventoryLevels function.
 * - OptimizeInventoryLevelsOutput - The return type for the optimizeInventoryLevels function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeInventoryLevelsInputSchema = z.object({
  salesPredictions: z
    .record(z.number())
    .describe('A record of monthly sales predictions for each product.'),
  currentInventoryLevels: z
    .record(z.number())
    .describe('A record of current inventory levels for each product.'),
  storageCapacity: z
    .number()
    .describe('The total storage capacity available for all products.'),
  holdingCostPercentage: z
    .number()
    .describe(
      'The cost of holding inventory, expressed as a percentage of the product value.'
    ),
  stockoutCost: z
    .number()
    .describe('The estimated cost of running out of stock for a product.'),
});

export type OptimizeInventoryLevelsInput = z.infer<
  typeof OptimizeInventoryLevelsInputSchema
>;

const OptimizeInventoryLevelsOutputSchema = z.record(z.string()).describe('A record of product names with their optimal inventory levels and rationale.');

export type OptimizeInventoryLevelsOutput = z.infer<
  typeof OptimizeInventoryLevelsOutputSchema
>;

export async function optimizeInventoryLevels(
  input: OptimizeInventoryLevelsInput
): Promise<OptimizeInventoryLevelsOutput> {
  return optimizeInventoryLevelsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeInventoryLevelsPrompt',
  input: {
    schema: OptimizeInventoryLevelsInputSchema,
  },
  output: {
    schema: OptimizeInventoryLevelsOutputSchema,
  },
  prompt: `You are an expert inventory optimization specialist.

  Given the following sales predictions, current inventory levels, storage capacity, holding cost percentage, and stockout cost, suggest optimal inventory levels for each product.

  Sales Predictions: {{{salesPredictions}}}
  Current Inventory Levels: {{{currentInventoryLevels}}}
  Storage Capacity: {{{storageCapacity}}}
  Holding Cost Percentage: {{{holdingCostPercentage}}}
  Stockout Cost: {{{stockoutCost}}}

  Consider factors such as minimizing waste, maximizing profits, and avoiding stockouts. Provide a brief rationale for each suggested inventory level.

  Return a record of product names with their optimal inventory levels and rationale, in JSON format.`,
});

const optimizeInventoryLevelsFlow = ai.defineFlow(
  {
    name: 'optimizeInventoryLevelsFlow',
    inputSchema: OptimizeInventoryLevelsInputSchema,
    outputSchema: OptimizeInventoryLevelsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
