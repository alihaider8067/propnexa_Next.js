// components/Modal.tsx
"use client";
import { MdOutlineClose } from "react-icons/md";

import { useRouter } from "next/navigation";


export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={() => router.back()}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white"
        onClick={(e) => e.stopPropagation()}
      >
       
        <button
          onClick={() => router.back()}
          className="absolute right-3 top-3 z-10 rounded-full bg-red-500 px-3 py-1 text-sm"
           aria-label="Close" >
            <MdOutlineClose size={18} />
        </button>
       
        {children}
      </div>
    </div>
  );
}