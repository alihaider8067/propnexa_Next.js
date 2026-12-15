"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/app/lib/api";

type Result = { error?: string; success?: string };

function refresh(id?: string) {
  revalidateTag("properties", "max");
  if (id) revalidateTag(`property-${id}`, "max");
  revalidatePath("/dashboard/Create");
  revalidatePath("/");
}

export async function createProperty(formData: FormData): Promise<Result> {
  const res = await apiFetch("/api/Property", { method: "POST", body: formData });

  if (res.status === 401) redirect("/login");
 if (!res.ok) {
  console.log("CREATE STATUS:", res.status);
  console.log("CREATE BODY:", await res.text());
  return { error: "Failed to create property" };
}

  refresh();
  return { success: "Property created successfully!" };
}

export async function updateProperty(
  id: string,
  data: { area: number; city: string; room: number; price: number; slug: string; imageUrl?: string }
): Promise<Result> {
  const res = await apiFetch(`/api/Property/${id}`, {
    method: "PUT",
    body: JSON.stringify({ id, updatePropertyDto: data }),
  });
  if (res.status === 401) redirect("/login");
  if (!res.ok) return { error: "Failed to update property" };
  refresh(id);
  return { success: "Property updated successfully!" };
}

export async function deleteProperty(id: string): Promise<Result> {
  const res = await apiFetch(`/api/Property/${id}`, { method: "DELETE" });
  if (res.status === 401) redirect("/login");
  if (!res.ok) return { error: "Failed to delete property" };
  refresh(id);
  return { success: "Property deleted successfully!" };
}