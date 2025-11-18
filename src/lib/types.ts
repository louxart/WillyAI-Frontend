export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
};

export type SaleItem = {
  product: Product;
  quantity: number;
};

export type Sale = {
  id: string;
  customerName: string;
  items: SaleItem[];
  total: number;
  date: Date;
};
