"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { apiFetch } from "@/lib/api";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Circle, PlusCircle } from "lucide-react";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const getCategoryVariant = (category: string) => {
    switch (category.toLowerCase()) {
      case "básicos":
        return "default";
      case "lácteos":
        return "secondary";
      case "panadería":
        return "outline";
      case "granos":
        return "destructive";
      default:
        return "default";
    }
  };

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await apiFetch("/productos");
        const mapped = (data as any[]).map((p) => ({
          id: String(p.id_producto ?? p.sku),
          sku: p.sku,
          name: p.descripcion,
          category: p.categoria ?? "",
          price: Number(p.precio_base ?? 0),
          stock: 0, // por ahora no maneja stock
        }));
        setProducts(mapped);
      } catch (error) {
        console.error("Error cargando productos:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (loading) {
    return <p className="p-6">Cargando productos...</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Productos</h1>
          <p className="text-muted-foreground">
            Gestiona el inventario de tus productos.
          </p>
        </header>

        <Button asChild>
          <Link href="/dashboard/products/new" className="flex items-center">
            <PlusCircle className="mr-2 h-4 w-4" />
            Añadir Producto
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Productos</CardTitle>
          <CardDescription>
            Todos los productos disponibles en tu tienda (desde PostgreSQL).
          </CardDescription>
        </CardHeader>
        <CardContent>
          {products.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Aún no hay productos registrados.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden w-[80px] sm:table-cell">
                    <span className="sr-only">Estado</span>
                  </TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead className="text-right">Precio base (S/)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="hidden sm:table-cell">
                      <Circle
                        className={`h-3 w-3 ${
                          product.price > 0
                            ? "text-green-500 fill-green-500"
                            : "text-orange-500 fill-orange-500"
                        }`}
                      />
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {product.sku}
                    </TableCell>
                    <TableCell className="font-medium">
                      {product.name}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getCategoryVariant(product.category)}>
                        {product.category || "Sin categoría"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {product.price.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
