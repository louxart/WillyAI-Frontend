import { SalesPredictionClient } from "@/components/predictive/sales-prediction-client";

export default function PredictiveSalesPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Análisis de Ventas Predictivas</h1>
        <p className="text-muted-foreground">Usa datos históricos para pronosticar futuras tendencias de ventas con IA.</p>
      </header>
      <SalesPredictionClient />
    </div>
  );
}
