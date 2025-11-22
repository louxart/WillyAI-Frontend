'use server';

/**
 * @fileOverview Flujo de optimización de inventario que sugiere niveles de inventario óptimos basados en predicciones de ventas.
 *
 * - optimizeInventoryLevels - Una función que sugiere niveles de inventario óptimos.
 * - OptimizeInventoryLevelsInput - El tipo de entrada para la función optimizeInventoryLevels.
 * - OptimizeInventoryLevelsOutput - El tipo de retorno para la función optimizeInventoryLevels.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeInventoryLevelsInputSchema = z.object({
  salesPredictions: z
    .record(z.number())
    .describe('Un registro de predicciones de ventas mensuales para cada producto.'),
  currentInventoryLevels: z
    .record(z.number())
    .describe('Un registro de los niveles de inventario actuales para cada producto.'),
  storageCapacity: z
    .number()
    .describe('La capacidad total de almacenamiento disponible para todos los productos.'),
  holdingCostPercentage: z
    .number()
    .describe(
      'El costo de mantener el inventario, expresado como un porcentaje del valor del producto.'
    ),
  stockoutCost: z
    .number()
    .describe('El costo estimado de quedarse sin stock para un producto.'),
});

export type OptimizeInventoryLevelsInput = z.infer<
  typeof OptimizeInventoryLevelsInputSchema
>;

const OptimizeInventoryLevelsOutputSchema = z.array(
    z.object({
        productName: z.string().describe('El nombre del producto.'),
        recommendation: z.string().describe('El nivel de inventario óptimo y la justificación para este producto.')
    })
).describe('Un array de productos con sus niveles de inventario óptimos y justificación.');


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
  prompt: `Eres un especialista experto en optimización de inventarios.

  Dadas las siguientes predicciones de ventas, niveles de inventario actuales, capacidad de almacenamiento, porcentaje de costo de mantenimiento y costo de agotamiento de stock, sugiere niveles de inventario óptimos para cada producto.

  Predicciones de Ventas: {{{salesPredictions}}}
  Niveles de Inventario Actuales: {{{currentInventoryLevels}}}
  Capacidad de Almacenamiento: {{{storageCapacity}}}
  Porcentaje de Costo de Mantenimiento: {{{holdingCostPercentage}}}
  Costo de Agotamiento de Stock: {{{stockoutCost}}}

  Considera factores como minimizar el desperdicio, maximizar las ganancias y evitar la falta de stock. Proporciona una breve justificación para cada nivel de inventario sugerido.

  Devuelve un array de objetos, donde cada objeto contenga el nombre del producto (productName) y la recomendación (nivel de inventario óptimo y justificación), en formato JSON.`,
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
