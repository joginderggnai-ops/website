import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.08)_0%,_transparent_60%)]" />
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-xl font-bold tracking-tight">Acme</span>
        <div className="hidden gap-8 text-sm font-medium text-blue-100 sm:flex">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <a
          href="#contact"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-700 shadow hover:bg-blue-50 transition-colors"
        >
          Get started
        </a>
      </nav>

      <div className="relative mx-auto max-w-4xl px-6 pb-28 pt-20 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-200">
          Now available
        </span>
        <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Build faster.<br />Ship smarter.
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg text-blue-100">
          The all-in-one platform that takes your team from idea to production — without the overhead.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-brand-700 shadow-lg hover:bg-blue-50 transition-colors"
          >
            Start for free
          </a>
          <a
            href="#features"
            className="rounded-full border border-white/30 px-8 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
          >
            See how it works
          </a>
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
          <Image
            src="/screenshot.png"
            alt="Product screenshot"
            width={1200}
            height={675}
            className="w-full"
            priority
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white" />
    </section>
  );
}
