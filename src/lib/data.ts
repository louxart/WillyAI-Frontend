import type { Product, Sale } from '@/lib/types';

export const mockUser = {
  name: 'Admin User',
  email: 'admin@example.com',
};

export const mockProducts: Product[] = [
  { id: 'PROD-001', name: 'Laptop Pro', category: 'Electronics', price: 1200.00, stock: 50 },
  { id: 'PROD-002', name: 'Smartphone X', category: 'Electronics', price: 800.00, stock: 150 },
  { id: 'PROD-003', name: 'Office Chair', category: 'Furniture', price: 150.00, stock: 75 },
  { id: 'PROD-004', name: 'Coffee Mug', category: 'Kitchenware', price: 15.00, stock: 300 },
  { id: 'PROD-005', name: 'Wireless Mouse', category: 'Accessories', price: 40.00, stock: 200 },
  { id: 'PROD-006', name: 'Mechanical Keyboard', category: 'Accessories', price: 120.00, stock: 90 },
  { id: 'PROD-007', name: 'Desk Lamp', category: 'Furniture', price: 60.00, stock: 110 },
  { id: 'PROD-008', name: 'Notebook Set', category: 'Office Supplies', price: 25.00, stock: 500 },
];

export const mockSales: Sale[] = [
  { 
    id: 'SALE-001', 
    customerName: 'John Doe',
    total: 1240.00, 
    date: new Date(),
    items: [{ product: mockProducts[0], quantity: 1 }, { product: mockProducts[4], quantity: 1 }] 
  },
  { 
    id: 'SALE-002', 
    customerName: 'Jane Smith',
    total: 800.00, 
    date: new Date(),
    items: [{ product: mockProducts[1], quantity: 1 }]
  },
  { 
    id: 'SALE-003', 
    customerName: 'Peter Jones',
    total: 165.00, 
    date: new Date(new Date().getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
    items: [{ product: mockProducts[2], quantity: 1 }, { product: mockProducts[3], quantity: 1 }] 
  },
  { 
    id: 'SALE-004', 
    customerName: 'Mary Williams',
    total: 145.00, 
    date: new Date(new Date().getTime() - 5 * 60 * 60 * 1000), // 5 hours ago
    items: [{ product: mockProducts[5], quantity: 1 }, { product: mockProducts[7], quantity: 1 }] 
  },
   { 
    id: 'SALE-005', 
    customerName: 'David Brown',
    total: 60.00, 
    date: new Date(new Date().getTime() - 24 * 60 * 60 * 1000), // Yesterday
    items: [{ product: mockProducts[6], quantity: 1 }] 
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

export const mockHistoricalSalesData = `month: 1, sales: 25000
month: 2, sales: 28000
month: 3, sales: 32000
month: 4, sales: 31000
month: 5, sales: 35000
month: 6, sales: 38000
month: 7, sales: 42000
month: 8, sales: 45000
month: 9, sales: 43000
month: 10, sales: 48000
month: 11, sales: 55000
month: 12, sales: 60000`;
