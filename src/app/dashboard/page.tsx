import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { DailySalesChart } from "@/components/dashboard/daily-sales-chart";
import { RecentSales } from "@/components/dashboard/recent-sales";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Aquí tienes un resumen de tus ventas de hoy.</p>
      </header>

      <DashboardStats />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Resumen de Ventas de Hoy</CardTitle>
            <CardDescription>Un resumen de las ventas a lo largo del día.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <DailySalesChart />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Ventas Recientes</CardTitle>
            <CardDescription>Una lista de tus transacciones más recientes.</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentSales />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
