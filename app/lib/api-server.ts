"server only";
import { Properties } from "@/types";

export async function getProperties(): Promise<Properties[]> {
  const res = await fetch(`${process.env.API_URL}/api/Property`, {
    next: { tags: ["properties"], revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to load properties");
  return res.json();
}


export async function getPropertyById(id: string): Promise<Properties | null> {
  const res = await fetch(`${process.env.API_URL}/api/Property/${id}`, {
    next: { tags: ["properties", `property-${id}`], revalidate: 60 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load property");
  return res.json();
}