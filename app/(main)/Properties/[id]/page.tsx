import { Metadata } from "next";
import PropertyDetail from "@/components/PropertyDetail";
import { getProperties } from "@/app/lib/api-server";
import { formatPrice } from "@/app/lib/formatPrice";
export async function generateMetadata(
  {
  params,
}:{
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const properties = await getProperties();
  const property = properties.find((p) => p.id === id);
  if (!property) {
    return {
      title: "Property Not Found",
      description: "The requested property could not be found.",
    };
  }

  const title = `${property.area} Marla House in ${property.city}`;
  const description = `${property.room} rooms, ${property.area} Marla in ${property.city}. Price: Rs. ${formatPrice(property.price)}.`; 
   return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: property.imageUrl
        ? [`${process.env.NEXT_PUBLIC_API_URL}${property.imageUrl}`]
        : [],
    },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PropertyDetail id={id} backHref="/" />;
}