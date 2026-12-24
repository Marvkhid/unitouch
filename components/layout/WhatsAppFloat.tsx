import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppLink("Hi UNITOUCH, I'd like to make an enquiry.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with UNITOUCH on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-pill bg-[#25D366] py-3 pl-3 pr-3 text-white shadow-[0_18px_40px_-14px_rgba(37,211,102,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:pr-5 sm:bottom-7 sm:right-7"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
        <MessageCircle size={18} />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[9rem] group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
