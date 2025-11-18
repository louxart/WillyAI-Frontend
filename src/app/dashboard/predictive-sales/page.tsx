import { SalesPredictionClient } from "@/components/predictive/sales-prediction-client";

export default function PredictiveSalesPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Predictive Sales Analysis</h1>
        <p className="text-muted-foreground">Use historical data to forecast future sales trends with AI.</p>
      </header>
      <SalesPredictionClient />
    </div>
  );
}
