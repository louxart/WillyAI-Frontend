import { InventoryOptimizationClient } from "@/components/inventory/inventory-optimization-client";

export default function InventoryOptimizationPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Optimización de Inventario</h1>
        <p className="text-muted-foreground">Obtén recomendaciones de IA para optimizar tus niveles de stock.</p>
      </header>
      <InventoryOptimizationClient />
    </div>
  );
}
