import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from "next";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: { default: "PropNexa", template: "%s | PropNexa" },
  description: "Find your perfect property.",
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
      <WhatsAppButton />
      
    </>
  );
}