import business from "../data/business.js";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-ink/90 backdrop-blur border-b border-white/5">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-xl tracking-tight">
          {business.name}
        </a>
        <div className="hidden sm:flex items-center gap-8 text-sm text-muted">
          <a href="#menu" className="hover:text-ivory transition-colors">Menu</a>
          <a href="#about" className="hover:text-ivory transition-colors">Story</a>
          <a href="#contact" className="hover:text-ivory transition-colors">Contact</a>
        </div>
        <a
          href={`tel:${business.phoneNumber.replace(/\s/g, "")}`}
          className="text-sm font-medium px-4 py-2 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ink transition-colors"
        >
          Call to order
        </a>
      </nav>
    </header>
  );
}
