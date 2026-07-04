export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="max-w-3xl mx-auto grid sm:grid-cols-[auto,1fr] gap-8 items-start">
        <span className="font-mono text-xs text-gold border border-gold/30 rounded-sm px-2 py-1 self-start">
          OUR STORY
        </span>
        <div>
          <h2 className="font-display text-3xl mb-4">
            Cooked the way your family does it
          </h2>
          <p className="text-muted leading-relaxed">
            Shweta's Kitchen started from one home kitchen and a simple idea:
            tiffins should taste like they were made by someone who knows
            you, not a factory. Every thali is cooked fresh in small batches
            each day, using the same recipes passed down in Northindian
            households for generations.
          </p>
        </div>
      </div>
    </section>
  );
}
