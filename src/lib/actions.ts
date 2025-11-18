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

const registerSchema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

export async function register(prevState: { error: string }, values: unknown) {
  const parsed = registerSchema.safeParse(values);

  if (!parsed.success) {
      const errorMessages = parsed.error.errors.map(e => e.message).join(' ');
    return {
      error: errorMessages || "Invalid registration data.",
    };
  }

  // In a real application, you would create a new user in the database.
  // For this demo, we'll just redirect to the dashboard.
  redirect("/dashboard");
}
