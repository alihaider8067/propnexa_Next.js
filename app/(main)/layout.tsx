import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PropNexa",
  description:
    "PropNexa is a modern property management platform that makes it easy to explore, " +
    "manage, and discover properties with a seamless and user-friendly experience.",
 
};
export default function MainLayout({
  children,
  modal,
 
}: {
  children: React.ReactNode;
  modal: React.ReactNode;

}) {
  return (
    <>
      <Navbar />
      <main>
        {children}
        {modal}
      </main>
      <Footer />
    </>
  );
}