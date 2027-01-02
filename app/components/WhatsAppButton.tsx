import { Mail, Phone } from "lucide-react";

const defaultMessage = "Hello, I am interested in your products. Please send me more details.";

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M3.6 17.1A10 10 0 1 1 7 20.7L2 22Z" />
      <path fill="currentColor" stroke="none" d="M8 6.7q.9-.4 1.3.4l1 2.3q.2.5-.2 1l-.8 1a8 8 0 0 0 3.8 3.4l1-1.3q.3-.4.9-.2l2.4 1.1q.4.2.2 1.1c-.4 1.7-2.1 2.4-3.8 1.9-3.4-1-6.7-4.3-7.3-7.1Q6.1 8 8 6.7Z" />
    </svg>
  );
}

export default function WhatsAppButton({
  label = "Chat with PowerBaseFit on WhatsApp",
  message = defaultMessage,
  catalog = false,
  productName
}: {
  label?: string;
  message?: string;
  catalog?: boolean;
  productName?: string;
}) {
  const whatsappUrl = `https://wa.me/8618963018533?text=${encodeURIComponent(message)}`;

  return (
    <div className="contact-dock" dir="ltr">
      <ul>
        <li>
          <a href="mailto:kloe@powerbasefit.com" aria-label="Email kloe@powerbasefit.com">
            <Mail aria-hidden="true" />
            <span>kloe@powerbasefit.com</span>
          </a>
        </li>
        <li>
          <a href="tel:+8618963018533" aria-label="Call +86 18963018533">
            <Phone aria-hidden="true" />
            <span>+86 18963018533</span>
          </a>
        </li>
        <li>
          <a className="whatsapp-button" data-whatsapp-catalog={catalog ? "" : undefined} data-product-name={productName} href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <WhatsAppIcon />
            <span>WhatsApp +86 18963018533</span>
          </a>
        </li>
      </ul>
      <a className="contact-dock-wa-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={label}>
        <WhatsAppIcon />
      </a>
    </div>
  );
}
