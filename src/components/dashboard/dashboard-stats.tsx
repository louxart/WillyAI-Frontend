import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DollarSign, ShoppingBag, Users, Activity } from "lucide-react";

const stats = [
  {
    title: "Today's Revenue",
    value: "$4,055.00",
    change: "+20.1% from last month",
    icon: DollarSign,
  },
  {
    title: "Today's Sales",
    value: "+120",
    change: "+180.1% from last month",
    icon: ShoppingBag,
  },
  {
    title: "New Customers",
    value: "+32",
    change: "+19% from last month",
    icon: Users,
  },
  {
    title: "Avg. Sale Value",
    value: "$33.79",
    change: "+2.2% from last month",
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
