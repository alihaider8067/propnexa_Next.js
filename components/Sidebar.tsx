"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdMenu, MdClose } from "react-icons/md";
import { logoutAction } from "@/app/(Admin)/(Auth)/login/actions";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/Create", label: "Create" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between bg-gray-900 px-4 text-white md:hidden">
        <h2 className="text-lg font-extrabold">PropNexa</h2>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="rounded p-1 hover:bg-gray-700"
        >
          <MdMenu size={26} />
        </button>
      </header>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gray-900 p-4 text-white transition-transform duration-300
          md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">PropNexa</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="rounded p-1 hover:bg-gray-700 md:hidden"
          >
            <MdClose size={22} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-2">
          {links.map((link) => {
            const isActive =
              link.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-2 ${
                  isActive
                    ? "bg-blue-600 font-bold text-white"
                    : "hover:bg-gray-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <form action={logoutAction}>
          <button
            type="submit"
            className="w-full rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Logout
          </button>
        </form>
      </aside>
    </>
  );
}