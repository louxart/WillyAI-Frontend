"use client";

import { useState, useEffect } from "react";
import type { Product, SaleItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Minus,
  X,
  CreditCard,
  Search,
  ShoppingBag,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api";

function generateBoletaNumber() {
  const next = Math.floor(Math.random() * 1_000_000);
  return `BOL-${String(next).padStart(6, "0")}`;
}

export function NewSaleForm() {
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [search, setSearch] = useState("");
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);

  const [numBoleta, setNumBoleta] = useState<string>(
    generateBoletaNumber()
  );
  const [fecha, setFecha] = useState("");

  useEffect(() => {
    setIsClient(true);
  }, []);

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
          stock: 0,
        })) as Product[];
        setProducts(mapped);
      } catch (err) {
        console.error("Error cargando productos para ventas:", err);
        toast({
          variant: "destructive",
          title: "Error",
          description: "No se pudieron cargar los productos.",
        });
      }
    }
    loadProducts();
  }, [toast]);

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.product.id === product.id
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.product.id !== productId)
    );
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const total = subtotal;

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleCompleteSale = async () => {
    if (cart.length === 0) {
      toast({
        variant: "destructive",
        title: "Carrito vacío",
        description:
          "Por favor, añade productos al carrito antes de completar la venta.",
      });
      return;
    }

    if (!fecha.trim()) {
      toast({
        variant: "destructive",
        title: "Falta la fecha",
        description: "Debes seleccionar la fecha de la venta.",
      });
      return;
    }

    const items = cart.map((item) => ({
      sku: item.product.sku,
      precio_unidad: item.product.price,
      cantidad_item: item.quantity,
      subtotal_item: item.product.price * item.quantity,
    }));

    const body = {
      num_boleta: numBoleta,
      fecha,
      importe_total_boleta: total,
      metodo_pago: null, // por ahora no se usa
      id_usuario: null, // sin login por ahora
      items,
    };

    try {
      const res = await apiFetch("/ventas", {
        method: "POST",
        body: JSON.stringify(body),
      });

      console.log("Venta creada:", res);

      toast({
        title: "¡Venta registrada!",
        description: `Boleta ${numBoleta} registrada correctamente.`,
      });

      setCart([]);
      setFecha("");
      setNumBoleta(generateBoletaNumber());
    } catch (error: any) {
      console.error("Error creando venta:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description:
          error?.message || "No se pudo registrar la venta.",
      });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Productos</CardTitle>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o SKU..."
                className="pl-8"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className="flex cursor-pointer flex-col overflow-hidden transition-transform hover:scale-105"
                    onClick={() => addToCart(product)}
                  >
                    <div className="flex-grow p-4">
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        SKU: {product.sku}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        S/ {product.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="bg-primary p-2 text-center text-xs font-bold text-primary-foreground">
                      AÑADIR AL CARRITO
                    </div>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Pedido Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 mb-4">
              <div className="text-sm text-muted-foreground">
                Número de boleta generado:
              </div>
              <div className="font-mono font-semibold text-lg">
                {numBoleta}
              </div>

              <Input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                required
              />
            </div>

            {cart.length > 0 ? (
              <ScrollArea className="h-[300px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead>Cant.</TableHead>
                      <TableHead className="text-right">
                        Total
                      </TableHead>
                      <TableHead>
                        <span className="sr-only">Acciones</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cart.map((item) => (
                      <TableRow key={item.product.id}>
                        <TableCell className="font-medium">
                          {item.product.name}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1
                                )
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span>{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1
                                )
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          S/{" "}
                          {(
                            item.product.price * item.quantity
                          ).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() =>
                              removeFromCart(item.product.id)
                            }
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            ) : (
              isClient && (
                <div className="flex h-[300px] flex-col items-center justify-center text-center text-muted-foreground">
                  <ShoppingBag className="h-16 w-16" />
                  <p className="mt-4">Tu carrito está vacío.</p>
                  <p>Haz clic en los productos para añadirlos.</p>
                </div>
              )
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <div className="w-full space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Total</span>
                <span>S/ {total.toFixed(2)}</span>
              </div>
              <Separator />
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={handleCompleteSale}
            >
              <CreditCard className="mr-2 h-5 w-5" />
              Registrar Venta
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
