export default function BottomCtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div
        className="relative overflow-hidden rounded-3xl px-8 py-16 text-center text-white shadow-2xl sm:px-14"
        style={{
          background: "radial-gradient(ellipse 80% 80% at 50% 20%, #1B4E96 0%, #0E2C59 55%, #081C3B 100%)",
        }}
      >
        <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-tight sm:text-4xl">
          Send us your structure. We will reply with a plan, a timeline and a fee in writing the same working day.
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/appointment"
            className="rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#0B2244] shadow-lg transition hover:bg-[#ECC262]"
          >
            Book Appointment
          </a>
          <a
            href="/contact"
            className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}