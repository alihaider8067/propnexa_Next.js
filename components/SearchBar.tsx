"use client";
import { CITIES } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
export default function SearchBar() {
  const router = useRouter();
  const params = useSearchParams();
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const query = new URLSearchParams();

    for (const [key, value] of data.entries()) {
      const v = String(value).trim();
      if (v) query.set(key, v);
    }

    const qs = query.toString();
    router.push(qs ? `/?${qs}` : "/");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
  const labelClass = "mb-1 block text-sm font-medium text-gray-600";

  return (

    <form
      key={params.toString()}
      onSubmit={handleSubmit}
      className="mx-auto mb-10 max-w-5xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
<div>
  <label className={labelClass}>City</label>
  <select
    name="city"
    defaultValue={params.get("city") ?? ""}
    className={inputClass}
  >
    <option value="">All cities</option>
    {CITIES.map((c) => (
      <option key={c} value={c}>{c}</option>
    ))}
  </select>
</div>

        <div>
          <label className={labelClass}>Area (Marla)</label>
          <input
            name="area"
            type="number"
            step="0.1"
            min="0"
            placeholder="e.g. 5"
            defaultValue={params.get("area") ?? ""}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Min Price (Rs)</label>
          <input
            name="minPrice"
            type="number"
            min="0"
            placeholder="e.g. 5000000"
            defaultValue={params.get("minPrice") ?? ""}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Max Price (Rs)</label>
          <input
            name="maxPrice"
            type="number"
            min="0"
            placeholder="e.g. 20000000"
            defaultValue={params.get("maxPrice") ?? ""}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Search
        </button>

        <button
          type="button"
          onClick={() => router.push("/")}
          className="rounded-lg bg-gray-100 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-200"
        >
          Reset
        </button>
      </div>
    </form>
  );
}