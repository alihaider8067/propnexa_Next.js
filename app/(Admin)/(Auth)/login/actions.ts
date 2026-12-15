"use server";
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
 
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");

  if (!email || !password) return { error: "Please enter email and password." };
  if (password.length < 6) return { error: "Minimum 6 character password." };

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

  redirect("/dashboard");
 
}