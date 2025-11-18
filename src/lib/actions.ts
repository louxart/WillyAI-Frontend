"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// The first argument is the previous state. We're not using it here.
export async function login(prevState: { error: string }, values: unknown) {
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
