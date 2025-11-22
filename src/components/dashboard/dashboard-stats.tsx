import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DollarSign, ShoppingBag, Users, Activity } from "lucide-react";

const stats = [
  {
    title: "Ingresos de Hoy",
    value: "$4,055.00",
    change: "+20.1% desde el mes pasado",
    icon: DollarSign,
  },
  {
    title: "Ventas de Hoy",
    value: "+120",
    change: "+180.1% desde el mes pasado",
    icon: ShoppingBag,
  },
  {
    title: "Nuevos Clientes",
    value: "+32",
    change: "+19% desde el mes pasado",
    icon: Users,
  },
  {
    title: "Valor Prom. de Venta",
    value: "$33.79",
    change: "+2.2% desde el mes pasado",
    icon: Activity,
  },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
