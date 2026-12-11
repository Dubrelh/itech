import { COMPANY_CONTACT } from "@/data/company";

export function FloatingWhatsApp() {
  const phone = COMPANY_CONTACT.phone.replace(/\D/g, "");

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact i-tech on WhatsApp"
      className="floating-whatsapp fixed bottom-[calc(env(safe-area-inset-bottom)+6rem)] right-4 z-[50] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-cyan lg:bottom-[calc(env(safe-area-inset-bottom)+1.5rem)] lg:right-6"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.02 3.2A12.7 12.7 0 0 0 5.08 22.34L3.4 28.5l6.3-1.65A12.7 12.7 0 1 0 16.02 3.2Zm0 23.1a10.34 10.34 0 0 1-5.27-1.44l-.38-.23-3.74.98 1-3.64-.25-.39a10.36 10.36 0 1 1 8.64 4.72Zm5.68-7.75c-.31-.16-1.85-.91-2.14-1.02-.29-.1-.5-.15-.71.16-.21.31-.82 1.02-1 1.23-.19.2-.37.23-.68.08-.31-.16-1.31-.49-2.5-1.55-.92-.82-1.55-1.84-1.73-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.11-.2.06-.39-.02-.54-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.52-.71-.53l-.61-.01c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.64s1.13 3.06 1.29 3.27c.16.21 2.23 3.4 5.4 4.77.75.32 1.34.52 1.8.67.76.24 1.45.21 2 .13.61-.09 1.85-.76 2.11-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.36Z" />
      </svg>
    </a>
  );
}
