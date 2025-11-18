"use client";

import { useState } from "react";
import { optimizeInventoryLevels, type OptimizeInventoryLevelsOutput } from "@/ai/flows/optimize-inventory-levels";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Loader2, Warehouse, Lightbulb } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { mockProducts } from "@/lib/data";

const initialInput = {
  salesPredictions: {
    'Laptop Pro': 30,
    'Smartphone X': 100,
    'Office Chair': 50,
    'Coffee Mug': 200,
  },
  currentInventoryLevels: Object.fromEntries(mockProducts.map(p => [p.name, p.stock])),
  storageCapacity: 5000,
  holdingCostPercentage: 5,
  stockoutCost: 50,
};

export function InventoryOptimizationClient() {
  const [recommendations, setRecommendations] = useState<OptimizeInventoryLevelsOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleOptimize = async () => {
    setLoading(true);
    setRecommendations(null);
    try {
      const result = await optimizeInventoryLevels(initialInput);
      setRecommendations(result);
    } catch (error) {
      console.error("Error optimizing inventory:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Optimization Parameters</CardTitle>
            <CardDescription>Current business parameters for optimization.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="capacity">Storage Capacity</Label>
              <Input id="capacity" defaultValue={initialInput.storageCapacity} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="holdingCost">Holding Cost (%)</Label>
              <Input id="holdingCost" defaultValue={initialInput.holdingCostPercentage} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stockoutCost">Stockout Cost ($)</Label>
              <Input id="stockoutCost" defaultValue={initialInput.stockoutCost} disabled />
            </div>
            <Button onClick={handleOptimize} disabled={loading} className="w-full">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
              {loading ? "Optimizing..." : "Generate Recommendations"}
            </Button>
             <p className="text-xs text-center text-muted-foreground pt-2">Note: Input data is pre-filled for demonstration.</p>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>AI Inventory Recommendations</CardTitle>
            <CardDescription>
              {recommendations ? "Optimal stock levels to minimize costs and maximize profit." : "Results will appear here."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[...Array(4)].map((_, i) => (
                  <Card key={i}>
                    <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
                    <CardContent className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            {!loading && recommendations && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Object.entries(recommendations).map(([product, recommendation]) => (
                  <Card key={product}>
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                      <div className="grid gap-1">
                        <CardTitle>{product}</CardTitle>
                        <CardDescription>Recommendation</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-start gap-4 text-sm">
                        <Lightbulb className="h-5 w-5 flex-shrink-0 text-primary" />
                        <p className="text-muted-foreground">{recommendation}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            {!loading && !recommendations && (
              <div className="flex h-[400px] flex-col items-center justify-center text-center text-muted-foreground">
                <Warehouse className="h-16 w-16" />
                <p className="mt-4 font-semibold">Ready to optimize?</p>
                <p>Click "Generate Recommendations" to get started.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
