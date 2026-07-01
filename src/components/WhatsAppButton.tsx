import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = '+923459379070';
  const defaultText = encodeURIComponent("Hello Ubaid Fast Food! I would like to ask a question or place an order.");
  const url = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${defaultText}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1ebd57] text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center group"
      title="Chat on WhatsApp"
      id="floating-whatsapp-btn"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap text-sm font-medium pl-0 group-hover:pl-2">
        Chat with Us
      </span>
    </a>
  );
}
