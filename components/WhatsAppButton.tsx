import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER; // 923001234567
  const text = encodeURIComponent("Hello, I am interested in a property on PropNexa.");

  if (!phone) return null;

  return (
    <a
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-10 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110 hover:bg-green-600"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}