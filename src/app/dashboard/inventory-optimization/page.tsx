import { InventoryOptimizationClient } from "@/components/inventory/inventory-optimization-client";

export default function InventoryOptimizationPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Inventory Optimization</h1>
        <p className="text-muted-foreground">Get AI-powered recommendations to optimize your stock levels.</p>
      </header>
      <InventoryOptimizationClient />
    </div>
  );
}
