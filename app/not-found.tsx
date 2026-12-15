import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center  px-6 text-center">
      <h1 className="text-2xl items-center justify-center">404 - Page Not Found</h1>
     <button  className="rounded-full bg-blue-600 mt-4 px-8 py-3 font-semibold text-white shadow-md transition duration-200 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300">
       <Link href="/">Go Home</Link>
     </button>
    </div>
  );
}