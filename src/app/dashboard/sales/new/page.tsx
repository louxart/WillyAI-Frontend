import { NewSaleForm } from "@/components/sales/new-sale-form";

export default function NewSalePage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">New Sale</h1>
        <p className="text-muted-foreground">Create a new transaction for a customer.</p>
      </header>
      <NewSaleForm />
    </div>
  );
}
