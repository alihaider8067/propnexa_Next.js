export const instant = false

import Sidebar from "@/components/Sidebar";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "PropNexa",
  robots: { index: false },
 description: "Find your perfect property.",
 
};


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Suspense fallback={<aside className="hidden w-60 bg-gray-900 md:block" />}>
        <Sidebar />
      </Suspense>
      <main className="min-w-0 flex-1 p-4 pt-18 md:p-6 md:pt-6">{children}</main>
    </div>
  );
}