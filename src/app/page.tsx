const services = [
  { number: "01", title: "Meet & Assist", copy: "A composed welcome from curb to gate, with a dedicated host anticipating every detail." },
  { number: "02", title: "Private Transfers", copy: "Discreet, polished journeys between terminal, aircraft and destination." },
  { number: "03", title: "Lounge Access", copy: "A quiet interval above the terminal rush, with comfort, refreshments and time." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07152f] text-[#f5f0e8]">
      <div className="grain" />
      <div className="ribbons ribbons-top" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="ribbons ribbons-bottom" aria-hidden="true"><i /><i /><i /></div>

      <nav className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-7 py-7 md:px-14 md:py-10">
        <a className="flex items-center gap-3" href="#top" aria-label="Ahlan home">
          <span className="brand-mark">A</span>
          <span className="tracking-[.34em] text-[11px] font-medium uppercase text-[#c99a4b]">Ahlan</span>
        </a>
        <div className="hidden items-center gap-10 text-[10px] uppercase tracking-[.27em] text-[#b6bdca] md:flex">
          <a href="#services" className="hover:text-[#d4a554]">The service</a>
          <a href="#story" className="hover:text-[#d4a554]">Our standard</a>
          <button className="border border-[#b88a40]/70 px-5 py-3 text-[#d4a554] transition hover:bg-[#c99a4b] hover:text-[#07152f]">العربية</button>
        </div>
        <button className="border border-[#b88a40]/70 px-4 py-2 text-[10px] uppercase tracking-[.2em] text-[#d4a554] md:hidden">Menu</button>
      </nav>

      <section id="top" className="relative z-10 mx-auto grid min-h-[640px] max-w-[1440px] items-center px-7 pb-20 pt-14 md:grid-cols-[1.1fr_.9fr] md:px-14 md:pb-32 md:pt-20">
        <div className="max-w-3xl">
          <p className="eyebrow reveal">Airport services · Libya & beyond</p>
          <h1 className="display reveal delay-1 mt-7 max-w-3xl">Arrive into<br /><em>another world.</em></h1>
          <p className="reveal delay-2 mt-8 max-w-md text-[15px] leading-7 text-[#b6bdca]">Seamless VIP assistance for the moments between here and there. Unhurried, personal and quietly exceptional.</p>
          <div className="reveal delay-3 mt-10 flex flex-wrap items-center gap-6">
            <a href="#contact" className="gold-button">Request assistance <span>↗</span></a>
            <span className="text-[10px] uppercase tracking-[.2em] text-[#7d899d]">Available 24 / 7</span>
          </div>
        </div>
        <div className="relative hidden h-full min-h-[430px] md:block">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="hero-stamp"><span>AH</span><small>Private aviation<br />ground services</small></div>
          <p className="absolute bottom-5 right-0 text-right text-[9px] uppercase leading-5 tracking-[.25em] text-[#69778f]">Tripoli · Benghazi<br />Misrata · International</p>
        </div>
      </section>

      <section id="services" className="relative z-10 border-t border-[#c99a4b]/20 bg-[#0a1b3a]/60 px-7 py-20 md:px-14 md:py-28">
        <div className="mx-auto max-w-[1440px]"><div className="mb-14 flex items-end justify-between"><div><p className="eyebrow">A considered arrival</p><h2 className="section-title mt-4">Every detail,<br /><em>already handled.</em></h2></div><span className="hidden text-[10px] uppercase tracking-[.25em] text-[#69778f] md:block">01 — 03</span></div>
          <div className="grid gap-px bg-[#c99a4b]/20 md:grid-cols-3">{services.map((service) => <article key={service.number} className="group bg-[#0a1b3a] p-7 transition hover:bg-[#10264d] md:min-h-[260px] md:p-9"><span className="text-[11px] tracking-[.2em] text-[#c99a4b]">{service.number}</span><h3 className="mt-16 font-serif text-2xl text-[#f5f0e8]">{service.title}</h3><p className="mt-4 max-w-xs text-sm leading-6 text-[#8e9aae]">{service.copy}</p><span className="mt-8 block text-[#c99a4b] opacity-0 transition group-hover:opacity-100">→</span></article>)}</div>
        </div>
      </section>

      <section id="story" className="relative z-10 mx-auto max-w-[1440px] px-7 py-24 md:flex md:items-center md:justify-between md:px-14 md:py-36"><p className="eyebrow">The Ahlan standard</p><p className="mt-6 max-w-2xl font-serif text-3xl leading-tight text-[#e7dfd2] md:mt-0 md:text-5xl">“Hospitality, with the instinct to know what you need before you ask.”</p></section>
      <footer id="contact" className="relative z-10 flex flex-col justify-between gap-8 border-t border-[#c99a4b]/20 px-7 py-8 text-[10px] uppercase tracking-[.2em] text-[#7d899d] md:flex-row md:px-14"><span>© 2026 Ahlan Airport Services</span><a href="mailto:concierge@ahlan.ly" className="text-[#c99a4b] hover:text-[#f5f0e8]">concierge@ahlan.ly ↗</a></footer>
    </main>
  );
}
