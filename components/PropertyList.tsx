import Link from "next/link";
import { getProperties } from "@/app/lib/api-server";

type SearchParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

export default async function PropertyList({
  searchParams,
  basePath = "/Properties",
}: {
  searchParams: Promise<SearchParams>;
  basePath?: string;
}) {
  const sp = await searchParams;

  const city = first(sp.city)?.trim().toLowerCase();
  const area = Number(first(sp.area));
  const minPrice = Number(first(sp.minPrice));
  const maxPrice = Number(first(sp.maxPrice));

  const hasArea = !!first(sp.area) && Number.isFinite(area);
  const hasMin = !!first(sp.minPrice) && Number.isFinite(minPrice);
  const hasMax = !!first(sp.maxPrice) && Number.isFinite(maxPrice);
  const isFiltering = !!city || hasArea || hasMin || hasMax;

  // Cached list se filter hota hai, API ko extra call nahi jati
  const all = await getProperties();
 

console.log(
  all.map(p => ({
    city: p.city,
    price: p.price,
    priceType: typeof p.price
  }))
);

  const properties = all.filter((p) => {
    if (city && !(p.city ?? "").toLowerCase().includes(city)) return false;
    if (hasArea && p.area !== area) return false;
    if (hasMin && (p.price ?? 0) < minPrice) return false;
    if (hasMax && (p.price ?? Infinity) > maxPrice) return false;
    return true;
  });

  if (properties.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">
        <p className="text-lg font-medium text-gray-600">
          {isFiltering
            ? "No properties match your search."
            : "No properties available."}
        </p>
        {isFiltering && (
          <Link
            href="/"
            className="mt-3 inline-block font-semibold text-blue-600 hover:underline"
          >
            Clear filters
          </Link>
        )}
      </div>
    );
  }

  return (
    <>
      {isFiltering && (
        <p className="mb-6 text-sm text-gray-500">
          {properties.length} propert{properties.length === 1 ? "y" : "ies"} found
        </p>
      )}

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <div
            key={property.id}
            className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-56 overflow-hidden bg-gray-100">
              {property.imageUrl ? (
                <img
                  src={`${process.env.NEXT_PUBLIC_API_URL}${property.imageUrl}`}
                  alt={property.city ?? "Property"}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-gray-400">
                  No image
                </div>
              )}

              <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1 text-sm font-semibold text-white shadow">
                Rs. {property.price?.toLocaleString() ?? "-"}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-900">
                {property.city}
              </h3>

              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                  {property.area} Marla
                </span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                   {property.room} Rooms
                </span>
              </div>

             <Link
  href={`${basePath}/${property.id}`}
  className="mt-5 block rounded-lg bg-blue-600 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
>
  View Details
</Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}