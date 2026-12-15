// lib/api.ts
import "server-only";
import { cookies } from "next/headers";

export async function apiFetch(path: string, options: RequestInit = {}) {
  const token = (await cookies()).get("token")?.value;

  const headers = new Headers(options.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
 
  if (typeof options.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(`${process.env.API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });
}