import type { Product, Sale } from '@/lib/types';

export const mockUser = {
  name: 'Usuario Admin',
  email: 'admin@ejemplo.com',
};

export const mockProducts: Product[] = [
  { id: 'PROD-001', name: 'Huevo (docena)', category: 'Básicos', price: 40.00, stock: 100 },
  { id: 'PROD-002', name: 'Azúcar (kg)', category: 'Básicos', price: 35.00, stock: 200 },
  { id: 'PROD-003', name: 'Arroz (kg)', category: 'Básicos', price: 28.00, stock: 150 },
  { id: 'PROD-004', name: 'Leche (litro)', category: 'Lácteos', price: 25.00, stock: 80 },
  { id: 'PROD-005', name: 'Pan de caja', category: 'Panadería', price: 45.00, stock: 60 },
  { id: 'PROD-006', name: 'Frijol (kg)', category: 'Granos', price: 30.00, stock: 120 },
  { id: 'PROD-007', name: 'Aceite (litro)', category: 'Básicos', price: 50.00, stock: 90 },
  { id: 'PROD-008', name: 'Café soluble (frasco)', category: 'Bebidas', price: 90.00, stock: 70 },
];

export const mockSales: Sale[] = [
  { 
    id: 'SALE-001', 
    customerName: 'Juan Pérez',
    total: 65.00, 
    date: new Date(),
    items: [{ product: mockProducts[0], quantity: 1 }, { product: mockProducts[3], quantity: 1 }] 
  },
  { 
    id: 'SALE-002', 
    customerName: 'Maria García',
    total: 35.00, 
    date: new Date(),
    items: [{ product: mockProducts[1], quantity: 1 }]
  },
  { 
    id: 'SALE-003', 
    customerName: 'Carlos López',
    total: 73.00, 
    date: new Date(new Date().getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
    items: [{ product: mockProducts[2], quantity: 1 }, { product: mockProducts[4], quantity: 1 }] 
  },
  { 
    id: 'SALE-004', 
    customerName: 'Ana Martinez',
    total: 80.00, 
    date: new Date(new Date().getTime() - 5 * 60 * 60 * 1000), // 5 hours ago
    items: [{ product: mockProducts[5], quantity: 1 }, { product: mockProducts[6], quantity: 1 }] 
  },
   { 
    id: 'SALE-005', 
    customerName: 'Luis Hernandez',
    total: 90.00, 
    date: new Date(new Date().getTime() - 24 * 60 * 60 * 1000), // Yesterday
    items: [{ product: mockProducts[7], quantity: 1 }] 
  },
];

export const mockDailySalesData = [
  { name: '8 AM', sales: 2 },
  { name: '9 AM', sales: 1 },
  { name: '10 AM', sales: 3 },
  { name: '11 AM', sales: 5 },
  { name: '12 PM', sales: 4 },
  { name: '1 PM', sales: 6 },
  { name: '2 PM', sales: 3 },
  { name: '3 PM', sales: 5 },
  { name: '4 PM', sales: 7 },
  { name: '5 PM', sales: 6 },
  { name: '6 PM', sales: 4 },
];

export const mockHistoricalSalesData = `mes: 1, ventas: 25000
mes: 2, ventas: 28000
mes: 3, ventas: 32000
mes: 4, ventas: 31000
mes: 5, ventas: 35000
mes: 6, ventas: 38000
mes: 7, ventas: 42000
mes: 8, ventas: 45000
mes: 9, ventas: 43000
mes: 10, ventas: 48000
mes: 11, ventas: 55000
mes: 12, ventas: 60000`;
