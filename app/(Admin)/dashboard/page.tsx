import { Suspense } from "react";
import PropertyList from "../../../components/PropertyList";


export default function DashboardPage({ 
searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div>
      {/* Hero Section */}
      <section className="h-[400px] relative">
        <img
          src="/dashboard.jpg"
          alt="Properties"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <h1 className="text-4xl font-bold text-white">
            Find Your Dream Property
          </h1>
        </div>
      </section>

      {/* Properties Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">
          Available Properties
        </h2>

        <Suspense fallback={<PropertySkeleton />}>
         <PropertyList
  searchParams={searchParams}
  basePath="/dashboard/Properties"
/>
        </Suspense>
      </section>
    </div>
  );
}

function PropertySkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[1, 2, 3].map((item) => (
        <div key={item} className="bg-gray-200 rounded-xl h-80 animate-pulse" />
      ))}
    </div>
  );
}