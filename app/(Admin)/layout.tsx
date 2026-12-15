
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PropNexa",
  robots: { index: false },
  description:
    "PropNexa is a modern property management platform that makes it easy to explore, " +
    "manage, and discover properties with a seamless and user-friendly experience.",
 
};
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
       
      <main>{children}</main>

    </>
  );
}