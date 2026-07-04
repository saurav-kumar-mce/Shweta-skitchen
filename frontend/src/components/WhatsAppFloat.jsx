import business from "../data/business.js";

export default function WhatsAppFloat() {
  const whatsappHref = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to place an order from " + business.name
  )}`;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-chili hover:bg-gold hover:text-ink text-ivory shadow-lg transition-colors"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.826.487 3.579 1.412 5.127L2 22l4.99-1.378a9.958 9.958 0 0 0 5.014 1.353h.005c5.518 0 10.004-4.486 10.004-10.004S17.522 2 12.004 2zm0 18.166h-.004a8.14 8.14 0 0 1-4.144-1.134l-.297-.176-3.033.838.85-2.97-.194-.306a8.128 8.128 0 0 1-1.256-4.41c0-4.505 3.667-8.172 8.182-8.172 2.186 0 4.24.852 5.786 2.398a8.126 8.126 0 0 1 2.395 5.787c0 4.505-3.667 8.145-8.185 8.145z" />
      </svg>
    </a>
  );
}
