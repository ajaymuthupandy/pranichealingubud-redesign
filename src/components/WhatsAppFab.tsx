import { waLink } from "@/content/site";
import { Icon } from "./Icon";

/** Wide-screen shortcut to WhatsApp. Below 1320px it would sit on top of content near the
 * right edge, so it only appears where the side margin has room for it. */
export function WhatsAppFab() {
  return (
    <a
      href={waLink("Hello, I’d like to book a session.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-30 hidden size-14 place-items-center rounded-full bg-brand text-white shadow-[0_10px_30px_-8px_rgb(11_58_47/0.6)] ring-4 ring-white/80 transition-[background-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-brand-dark min-[1320px]:grid"
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  );
}
