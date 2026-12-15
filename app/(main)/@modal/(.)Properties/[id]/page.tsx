// app/(main)/@modal/(.)Properties/[id]/page.tsx
import { Suspense } from "react";
import PropertyDetail from "@/components/PropertyDetail";
import Modal from "@/components/Modal";

async function ModalContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Modal>
  <PropertyDetail id={id} backHref="/" />;
  </Modal>
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <ModalContent params={params} />
    </Suspense>
  );
}