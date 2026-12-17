
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PropNexa",
  robots: { index: false },
 description: "Find your perfect property.",
 
};
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
       
      <main>{children}</main>

    </>
  );
}