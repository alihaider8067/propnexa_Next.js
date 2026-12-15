import Hero from "@/components/Hero";
import { Suspense } from "react";
import PropertyList from "@/components/PropertyList";
import SearchBar from "@/components/SearchBar";

function PropertyListSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100"
        >
          <div className="h-56 bg-gray-200" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-2/3 rounded bg-gray-200" />
            <div className="h-4 w-1/2 rounded bg-gray-200" />
            <div className="h-10 w-full rounded-lg bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}


export default function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main className="overflow-hidden">
      <Hero />

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
              Featured
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Latest Properties
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-500">
              Find your perfect home and explore available properties across
              different cities. 
             
            </p>
          </div>

  
          <Suspense fallback={<div className="mb-10 h-48" />}>
            <SearchBar />
          </Suspense>

          <Suspense fallback={<PropertyListSkeleton />}>
            <PropertyList searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}