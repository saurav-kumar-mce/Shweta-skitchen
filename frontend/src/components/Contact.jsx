import business from "../data/business.js";

export default function Contact() {
  const whatsappHref = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to place an order from " + business.name
  )}`;

  return (
    <section id="contact" className="px-6 py-24 bg-surface">
      <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-3xl mb-6">Get in touch</h2>
          <dl className="space-y-4 text-muted">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wide text-gold mb-1">
                Hours
              </dt>
              <dd>{business.hours}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wide text-gold mb-1">
                Location
              </dt>
              <dd>{business.address}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wide text-gold mb-1">
                Phone
              </dt>
              <dd>{business.phoneNumber}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-4 justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center bg-chili hover:bg-gold hover:text-ink text-ivory font-medium px-6 py-4 rounded-sm transition-colors"
          >
            Order on WhatsApp
          </a>
          <a
            href={`tel:${business.phoneNumber.replace(/\s/g, "")}`}
            className="text-center border border-gold/40 text-gold hover:bg-gold hover:text-ink font-medium px-6 py-4 rounded-sm transition-colors"
          >
            Call {business.phoneNumber}
          </a>
        </div>
      </div>
    </section>
  );
}
