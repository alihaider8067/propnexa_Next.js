"use client";
import Link from "next/link";
import {  usePathname } from "next/navigation";
import {logoutAction} from "@/app/(Admin)/(Auth)/login/actions";
const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/Create", label: "Create" },
];

export default function Sidebar() {
  const pathname = usePathname();




  return (
    <aside className="sticky top-0 h-screen w-60 shrink-0  bg-gray-900 text-white">
      <h2 className="mb-6 text-xl font-bold">PropNexa</h2>

      <nav className="flex flex-1 flex-col gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-lg px-3 py-2 ${
              pathname === link.href
                ? "bg-black text-white"
                : "hover:bg-blue-700"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <button
        onClick={logoutAction}
        className="mt-170 rounded-lg bg-red-600 px-19 py-2 text-white hover:bg-red-700"
      >
        Logout
      </button>
    </aside>
  );
}