import business from "../data/business.js";

export default function Hero() {
  const whatsappHref = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to place an order from " + business.name
  )}`;

  return (
    <section id="top" className="relative pt-40 pb-24 px-6 overflow-hidden">
      {/* signature: rising steam wisps behind the headline */}
      <div className="pointer-events-none absolute inset-0 flex justify-center">
        <svg
          className="opacity-30"
          width="420"
          height="420"
          viewBox="0 0 420 420"
          fill="none"
        >
          <path
            className="steam steam-1"
            d="M150 380 C 130 320, 180 300, 160 240 C 140 180, 190 160, 170 100"
            stroke="#E8A33D"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            className="steam steam-2"
            d="M220 390 C 200 330, 250 310, 230 250 C 210 190, 260 170, 240 110"
            stroke="#C1421A"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        <p className="uppercase tracking-[0.25em] text-xs text-gold mb-6">
          Cloud kitchen · {business.address}
        </p>
        <h1 className="font-display text-5xl sm:text-6xl leading-[1.05] mb-6">
          {business.tagline}
        </h1>
        <p className="text-muted text-lg mb-10 max-w-xl mx-auto">
          Just message us your order and we'll
          have it at your door hot and on time.
        </p>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-chili hover:bg-gold hover:text-ink text-ivory font-medium px-8 py-4 rounded-sm transition-colors"
        >
          <span className="font-mono text-xs border border-current px-2 py-1 rounded-sm">
            ORDER
          </span>
          Message on WhatsApp
        </a>
      </div>

      <style>{`
        @keyframes rise {
          0% { transform: translateY(0); opacity: 0; }
          15% { opacity: 0.6; }
          100% { transform: translateY(-40px); opacity: 0; }
        }
        .steam { animation: rise 6s ease-in-out infinite; transform-origin: center; }
        .steam-2 { animation-delay: 2s; }
        @media (prefers-reduced-motion: reduce) {
          .steam { animation: none; opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
