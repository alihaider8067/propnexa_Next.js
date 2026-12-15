"use server";

import { revalidatePath } from "next/cache";
export async function refreshProperties() {
  revalidatePath("/");                                 
  revalidatePath("/dashboard/Create");            
  revalidatePath("/Properties/[id]", "page");           
  revalidatePath("/dashboard/properties/[id]", "page");
}