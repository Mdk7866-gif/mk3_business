import { contact } from "@/data/business";
import WhatsAppIcon from "./social_media_icon/WhatsAppIcon";

export function PhoneIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.56 3.6.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.56 3.6a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

export default function ContactActions() {
  return (
    <nav className="floating-contact" aria-label="Contact options">
      <a className="contact-whatsapp" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Ask about the quotation on WhatsApp (opens in a new tab)" title="Chat on WhatsApp">
        <WhatsAppIcon />
      </a>
      <a className="contact-call" href={contact.call} aria-label="Call about the quotation" title="Call about the quotation">
        <PhoneIcon />
      </a>
    </nav>
  );
}
