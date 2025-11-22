export type Product = {
  id: string;        
  sku: string;       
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
  id_venta: number;
  num_boleta: string;
  fecha: string;                 
  importe_total_boleta: number;
  metodo_pago: string | null;
  id_usuario: number | null;
};
