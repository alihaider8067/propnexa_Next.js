import Link from "next/link";
import { notFound } from "next/navigation";
import { getProperties } from "@/app/lib/api-server";

export default async function PropertyDetail({
  id,
  backHref,
}: {
  id: string;
  backHref: string;
}) {

  const properties = await getProperties();
  const property = properties.find((p) => p.id === id);

  if (!property) notFound();

  return (
    <div className="mx-auto max-w-4xl p-8">
      <Link href={backHref} className="text-blue-600 hover:underline">
        <button className="mt-3 rounded-full bg-blue-600 px-8 py-2 font-semibold text-white transition hover:bg-blue-700" >
            ← Back
        </button>
      </Link>

      <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-100">
        {property.imageUrl ? (
          <img
            src={`${process.env.NEXT_PUBLIC_API_URL}${property.imageUrl}`}
            alt={property.city ?? "Property"}
            className="h-80 w-full object-cover"
          />
        ) : (
          <div className="flex h-80 items-center justify-center bg-gray-100 text-gray-400">
            No image
          </div>
        )}

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900">{property.city}</h1>

          <p className="mt-2 text-2xl font-semibold text-blue-600">
            Rs. {property.price?.toLocaleString() ?? "-"}
          </p>

          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full text-1xl bg-gray-100 px-4 py-2 text-gray-700">
              {property.area} Marla
            </span>
            <span className="rounded-full text-1xl bg-gray-100 px-4 py-2 text-gray-700">
               {property.room} Rooms
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}