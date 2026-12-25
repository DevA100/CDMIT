import { WhatsAppIcon } from "./icons";
import { whatsappUrl } from "@/data/site";

/** Floating chat button on every page. Opens WhatsApp directly. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl("Hello CDMIT, I would like to make an enquiry.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CDMIT on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#128c7e] p-3.5 text-white shadow-lg transition-transform hover:scale-105 motion-reduce:transition-none sm:pr-5"
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden text-sm font-medium sm:inline">Chat with us</span>
    </a>
  );
}
