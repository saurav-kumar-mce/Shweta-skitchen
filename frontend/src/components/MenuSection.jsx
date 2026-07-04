import menu from "../data/menu.json";
import business from "../data/business.js";

function MenuItem({ item }) {
  const orderHref = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    `Hi! I'd like to order: ${item.name}`
  )}`;

  return (
    <a
      href={orderHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-baseline py-3 border-b border-white/5 hover:border-gold/30 transition-colors"
    >
      <div className="flex-1">
        <span className="font-display text-lg group-hover:text-gold transition-colors">
          {item.name}
        </span>
        <p className="text-sm text-muted mt-0.5">{item.description}</p>
      </div>
      <span className="leader" aria-hidden="true"></span>
      <span className="font-mono text-sm text-gold">₹{item.price}</span>
    </a>
  );
}

export default function MenuSection() {
  return (
    <section id="menu" className="px-6 py-24 bg-surface">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-3xl mb-2">Today's menu</h2>
        <p className="text-muted mb-12">
          Tap any dish to order it directly on WhatsApp.
        </p>

        {menu.map((section) => (
          <div key={section.category} className="mb-12 last:mb-0">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-chili mb-4">
              {section.category}
            </h3>
            <div>
              {section.items.map((item) => (
                <MenuItem key={item.name} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
