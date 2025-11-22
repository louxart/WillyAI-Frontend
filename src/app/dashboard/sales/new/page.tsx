import { NewSaleForm } from "@/components/sales/new-sale-form";

export default function NewSalePage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Nueva Venta</h1>
        <p className="text-muted-foreground">
          Crea una nueva transacción para un cliente.
        </p>
      </header>
      <NewSaleForm />
    </div>
  );
}
