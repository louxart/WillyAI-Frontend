"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function login(formData: FormData) {
  const values = Object.fromEntries(formData.entries());
  const parsed = loginSchema.safeParse(values);

  if (!parsed.success) {
    return {
      error: "Invalid email or password.",
    };
  }

  // In a real application, you would validate credentials against a database.
  // For this demo, we'll just redirect to the dashboard.

  redirect("/dashboard");
}
