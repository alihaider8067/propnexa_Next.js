// app/properties/[id]/page.tsx   ->  URL: /properties/<id>
import PropertyDetail from "@/components/PropertyDetail";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PropertyDetail id={id} backHref="/" />;
}