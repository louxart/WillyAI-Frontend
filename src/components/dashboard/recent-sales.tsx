import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockSales } from "@/lib/data";

function getInitials(name: string) {
  const names = name.split(' ');
  if (names.length > 1) {
    return `${names[0][0]}${names[1][0]}`;
  }
  return names[0].substring(0, 2);
}

export function RecentSales() {
  return (
    <div className="space-y-6">
      {mockSales.slice(0, 5).map(sale => (
        <div key={sale.id} className="flex items-center">
          <Avatar className="h-9 w-9">
             <AvatarImage 
                src={`https://picsum.photos/seed/${sale.id}/40/40`}
                alt="Avatar" 
                data-ai-hint="person face" />
            <AvatarFallback>{getInitials(sale.customerName)}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{sale.customerName}</p>
            <p className="text-sm text-muted-foreground">
              {sale.items.map(item => item.product.name).join(', ')}
            </p>
          </div>
          <div className="ml-auto font-medium">+${sale.total.toFixed(2)}</div>
        </div>
      ))}
    </div>
  );
}
