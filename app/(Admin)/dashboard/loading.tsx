export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50">

      <div className="h-[400px] w-full bg-gray-300 animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="h-8 w-64 bg-gray-300 rounded mb-8 animate-pulse" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white rounded-xl shadow-md">
              <div className="h-56 bg-gray-300 animate-pulse" />

              <div className="p-5 space-y-4">
                <div className="h-6 w-40 bg-gray-300 rounded" />
                <div className="h-4 w-32 bg-gray-300 rounded" />
                <div className="h-4 w-36 bg-gray-300 rounded" />
                <div className="h-10 w-full bg-gray-300 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}