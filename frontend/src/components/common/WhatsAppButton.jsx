import { MessageCircle } from "lucide-react";

function WhatsAppButton() {
  const phoneNumber = "923121421989";
  const message = "Hello, I want information about Three Star Hostel.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300"
    >
      <MessageCircle size={28} />
    </a>
  );
}

export default WhatsAppButton;