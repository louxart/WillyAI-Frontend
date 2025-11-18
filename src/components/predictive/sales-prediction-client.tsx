"use client";

import { useState } from "react";
import { predictFutureSales, type PredictFutureSalesOutput } from "@/ai/flows/predict-future-sales";
import { mockHistoricalSalesData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { BrainCircuit, Loader2 } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

type SalesData = { month: number; sales: number };

const chartConfig = {
  sales: {
    label: "Ventas",
    color: "hsl(var(--primary))",
  },
};

export function SalesPredictionClient() {
  const [historicalData, setHistoricalData] = useState(mockHistoricalSalesData);
  const [prediction, setPrediction] = useState<PredictFutureSalesOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [parsedPredictionData, setParsedPredictionData] = useState<SalesData[]>([]);

  const handlePredict = async () => {
    setLoading(true);
    setPrediction(null);
    try {
      const result = await predictFutureSales({ historicalSalesData: historicalData });
      setPrediction(result);
      parsePredictionData(result.salesPrediction);
    } catch (error) {
      console.error("Error prediciendo ventas:", error);
    } finally {
      setLoading(false);
    }
  };

  const parsePredictionData = (data: string) => {
    const lines = data.split('\n').filter(line => line.trim() !== '');
    const salesData: SalesData[] = lines.map(line => {
        const monthMatch = line.match(/month:\s*(\d+)/);
        const salesMatch = line.match(/sales:\s*(\d+)/);
        return {
            month: monthMatch ? parseInt(monthMatch[1], 10) : 0,
            sales: salesMatch ? parseInt(salesMatch[1], 10) : 0,
        };
    }).filter(d => d.month > 0 && d.sales > 0);
    setParsedPredictionData(salesData);
  };
  
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const chartData = parsedPredictionData.map(d => ({ ...d, monthName: monthNames[d.month - 1] }));


  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Datos Históricos</CardTitle>
            <CardDescription>Introduce tus datos históricos de ventas, un mes por línea.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={historicalData}
              onChange={(e) => setHistoricalData(e.target.value)}
              rows={15}
              className="font-mono text-sm"
              placeholder="ej., mes: 1, ventas: 25000"
            />
            <Button onClick={handlePredict} disabled={loading} className="w-full">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <BrainCircuit className="mr-2 h-4 w-4" />
              )}
              {loading ? "Analizando..." : "Generar Predicción"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Pronóstico de Ventas con IA</CardTitle>
            <CardDescription>
              {prediction ? "Aquí están las ventas predichas para el próximo período." : "Los resultados del análisis se mostrarán aquí."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading && (
              <div className="space-y-6">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-[300px] w-full mt-4" />
              </div>
            )}
            {!loading && prediction && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg">Resumen de Tendencia</h3>
                  <p className="text-muted-foreground">{prediction.summary}</p>
                </div>

                <div>
                   <h3 className="font-semibold text-lg mb-2">Gráfico de Ventas Predichas</h3>
                   <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <XAxis dataKey="monthName" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                        <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} unit="$" tickFormatter={(value) => `${value/1000}k`} />
                        <Tooltip
                          cursor={false}
                          content={<ChartTooltipContent formatter={(value) => `$${value.toLocaleString()}`} />}
                        />
                        <Bar dataKey="sales" fill="var(--color-sales)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </div>
            )}
            {!loading && !prediction && (
              <div className="flex h-[400px] flex-col items-center justify-center text-center text-muted-foreground">
                <BrainCircuit className="h-16 w-16" />
                <p className="mt-4 font-semibold">¿Listo para las predicciones?</p>
                <p>Introduce tus datos y haz clic en "Generar Predicción" para empezar.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
