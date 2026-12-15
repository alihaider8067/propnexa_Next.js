// app/properties/[id]/loading.tsx
export default function Loading() {
  return (
    <div className="mx-auto max-w-4xl animate-pulse p-8">
      <div className="h-5 w-16 rounded bg-gray-200" />
      <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-100">
        <div className="h-80 bg-gray-200" />
        <div className="space-y-3 p-6">
          <div className="h-8 w-1/3 rounded bg-gray-200" />
          <div className="h-6 w-1/4 rounded bg-gray-200" />
          <div className="h-10 w-1/2 rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
}