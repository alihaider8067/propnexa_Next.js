"use server";
import { loginSchema } from "@/app/lib/schema";
import { cookies } from "next/headers";
import {redirect } from "next/navigation";


export async function logoutAction() {
  (await cookies()).delete("token");
  redirect("/");
}
export async function loginAction(

  prevState: { error?: string } | null,
  formData: FormData
) {
 const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors.email?.[0] ||
       parsed.error.flatten().fieldErrors.password?.[0] || "Invalid input." };
  }
   const { email, password } = parsed.data;
  let token: string | undefined;

  try {
    const res = await fetch(`${process.env.API_URL}/api/Account/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    if (!res.ok) return { error: "Invalid email or password." };

    const data = await res.json();
    token = data.token ?? data.accessToken;
  } catch {
    return { error: "Server error. Try again." };
  }

  if (!token) return { error: "Backend did not return a token." };

  (await cookies()).set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  // redirect("/dashboard");
  return { success: "Login successful!" } ;
 
}