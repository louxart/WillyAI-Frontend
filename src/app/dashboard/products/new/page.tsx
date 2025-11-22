"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Save } from "lucide-react";

type NewProductFormState = {
  sku: string;
  name: string;
  category: string;
  unidad_medida: string;
  rotacion_cod: string;
  stock: string;
  price: string;
};

type FormErrors = {
  sku: string;
  category: string;
  stock: string;
  price: string;
};

export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState<NewProductFormState>({
    sku: "",
    name: "",
    category: "",
    unidad_medida: "",
    rotacion_cod: "",
    stock: "",
    price: "",
  });

  const [errors, setErrors] = useState<FormErrors>({
    sku: "",
    category: "",
    stock: "",
    price: "",
  });

  const handleChange =
    (field: keyof NewProductFormState) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    let hasError = false;
    const newErrors: FormErrors = {
      sku: "",
      category: "",
      stock: "",
      price: "",
    };

    if (!form.sku.trim()) {
      newErrors.sku = "El SKU es obligatorio.";
      hasError = true;
    }

    if (!form.category) {
      newErrors.category = "Debes seleccionar una categoría.";
      hasError = true;
    }

    const stockValue = Number(form.stock);
    if (isNaN(stockValue) || stockValue <= 0) {
      newErrors.stock = "El stock inicial debe ser mayor que 0.";
      hasError = true;
    }

    const priceValue = Number(form.price);
    if (isNaN(priceValue) || priceValue <= 0.1) {
      newErrors.price = "El precio debe ser mayor que 0.10.";
      hasError = true;
    }

    setErrors(newErrors);
    if (hasError) return;

    try {
      const body = {
        sku: form.sku,
        descripcion: form.name,
        categoria: form.category,
        unidad_medida: form.unidad_medida,
        precio_base: Number(form.price),
        rotacion_cod: form.rotacion_cod,
      };

      await apiFetch("/productos", {
        method: "POST",
        body: JSON.stringify(body),
      });

      alert("Producto creado correctamente.");
      router.push("/dashboard/products");
    } catch (error) {
      console.error("Error al crear producto:", error);
      alert("Hubo un error al crear el producto.");
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Encabezado con botón de volver */}
      <div className="flex items-center justify-between">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Nuevo producto</h1>
          <p className="text-muted-foreground">
            Registra un nuevo producto en tu inventario.
          </p>
        </header>

        <Button variant="outline" asChild>
          <Link href="/products" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Datos del producto</CardTitle>
          <CardDescription>
            Completa la información básica del producto. Los campos marcados
            deben cumplir las validaciones.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* SKU */}
            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                placeholder="ABC123"
                value={form.sku}
                onChange={handleChange("sku")}
                required
              />
              {errors.sku && (
                <p className="text-sm text-red-500">{errors.sku}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Descripción / nombre</Label>
              <Input
                id="name"
                placeholder="Arroz costal 50kg"
                value={form.name}
                onChange={handleChange("name")}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Categoría</Label>
              <Select
                value={form.category}
                onValueChange={(value) =>
                  setForm((prev) => ({ ...prev, category: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Básicos">Básicos</SelectItem>
                  <SelectItem value="Lácteos">Lácteos</SelectItem>
                  <SelectItem value="Panadería">Panadería</SelectItem>
                  <SelectItem value="Granos">Granos</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-sm text-red-500">{errors.category}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="unidad_medida">Unidad de medida</Label>
                <Input
                  id="unidad_medida"
                  placeholder="kg, unidad, caja, etc."
                  value={form.unidad_medida}
                  onChange={handleChange("unidad_medida")}
                />
              </div>

              <div className="space-y-2">
                <Label>Rotación</Label>
                <Select
                  value={form.rotacion_cod}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, rotacion_cod: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona la rotación" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">A (muy alta)</SelectItem>
                    <SelectItem value="B">B (alta)</SelectItem>
                    <SelectItem value="C">C (media)</SelectItem>
                    <SelectItem value="D">D (naja)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="stock">Stock inicial</Label>
                <Input
                  id="stock"
                  type="number"
                  min={0}
                  placeholder="0"
                  value={form.stock}
                  onChange={handleChange("stock")}
                  required
                />
                {errors.stock && (
                  <p className="text-sm text-red-500">{errors.stock}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Precio unitario (S/)</Label>
                <Input
                  id="price"
                  type="number"
                  min={0}
                  step="0.01"
                  placeholder="0.00"
                  value={form.price}
                  onChange={handleChange("price")}
                  required
                />
                {errors.price && (
                  <p className="text-sm text-red-500">{errors.price}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="submit" className="flex items-center">
                <Save className="mr-2 h-4 w-4" />
                Guardar producto
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
