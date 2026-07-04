import business from "../data/business.js";

export default function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-white/5">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted">
        <span>© {new Date().getFullYear()} {business.name}</span>
        <a
          href={business.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gold transition-colors"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}
