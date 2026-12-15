
"use client";
import { useRouter } from "next/navigation";
import { startTransition } from "react";
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-gray-50 px-6 text-center">
      {/* Error Icon */}
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
        <span className="text-4xl font-bold text-red-600">!</span>
      </div>

      {/* Error Heading */}
      <h2 className="mb-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
        Something went wrong!
      </h2>

      <p className="mt-2 text-gray-500">
        {error.message}
      </p>
      {/* Description */}
      <p className="mb-8 max-w-md text-base leading-7 text-gray-600">
        We are sorry, but something unexpected happened while loading
        this page. Please try again.
      </p>

      {/* Retry Button */}
      <button
        onClick={() => reset()}
        className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white shadow-md transition duration-200 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        Try Again
      </button>

      <p className="mt-6 text-sm text-gray-400">
        PropNexa – Your Property, Our Priority
      </p>
    </div>
  );
}
