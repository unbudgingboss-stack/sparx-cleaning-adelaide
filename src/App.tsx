import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'

const services = [
  ['Regular Home Cleaning', 'Consistent weekly or fortnightly upkeep covering dusting, vacuuming, mopping, bathrooms, and kitchens.', 'Regular Clean'],
  ['Deep & Spring Cleaning', 'Top-to-bottom scrubbing for skirting boards, build-up, blinds, and neglected areas.', 'Deep Clean'],
  ['End-of-Lease / Move-In Cleaning', 'Thorough vacate cleaning tailored to pass strict Adelaide property manager inspections.', 'End-of-Lease'],
  ['Kitchen & Bathroom Detailing', 'Sanitising ovens, rangehoods, tiles, grout, and glass shower screens to a streak-free shine.', 'Kitchen/Bathroom Detail'],
]
const suburbs = ['Glenside', 'Burnside', 'Norwood']
const reviews = [
  ['Arvar Singh Raizada', 'One of the best cleaning service providers in town! Worth every dollar.'],
  ['Gaurav Gulati', 'Amazing services — super thorough and reliable.'],
  ['Lachlan Andersen', 'Great attention to detail and easy to deal with.'],
]
const paths: Record<string, string> = {
  star: 'M12 2l2.5 7 7.5 3-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-3z',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M8 12l3 3 5-6',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0116 0z M12 7a3 3 0 100 6 3 3 0 000-6z',
  calendar: 'M4 5h16v15H4z M4 10h16 M8 3v4 M16 3v4',
  check: 'M5 12l4 4L19 6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  home: 'M3 11l9-8 9 8 M5 10v11h14V10 M10 21v-7h4v7',
  key: 'M15 3a6 6 0 00-5 9L3 19v2h4v-3h3l3-3a6 6 0 102-12z',
  drop: 'M12 2C9 7 5 11 5 15a7 7 0 0014 0c0-4-4-8-7-13z M8 15a4 4 0 004 4',
}
function Icon({ name, size = 21 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
const wrap = 'mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-extrabold'
const field = 'mt-2 min-h-12 w-full rounded-xl border border-forest/25 bg-sage px-3 py-2 text-sm'
const heading = 'font-display text-4xl font-semibold tracking-tight sm:text-5xl'
function Kicker({ children }: { children: string }) {
  return <p className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-[.2em] uppercase"><Icon name="star" size={15} />{children}</p>
}
function Logo() {
  return <span className="inline-flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-forest text-gold"><Icon name="star" size={23} /></span><span><span className="block font-display text-[23px] leading-none font-bold">Sparx Cleaning</span><span className="mt-1 block text-xs leading-none font-extrabold tracking-[.22em] uppercase">Adelaide</span></span></span>
}
function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className={`${className} grid place-items-center bg-sage p-6 text-center text-sm text-forest`}>Photo unavailable</div> : <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />
}
function Transformation() {
  const [position, setPosition] = useState(50)
  const slider = useRef<HTMLInputElement>(null)
  function move(e: PointerEvent<HTMLDivElement>) {
    const bounds = e.currentTarget.getBoundingClientRect()
    setPosition(Math.max(0, Math.min(100, Math.round((e.clientX - bounds.left) / bounds.width * 100))))
  }
  return <div className="relative mx-auto aspect-[1.35] max-w-4xl cursor-ew-resize touch-pan-y overflow-hidden rounded-2xl bg-sage shadow-lg focus-within:ring-4 focus-within:ring-forest sm:aspect-[2]" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); slider.current?.focus({ preventScroll: true }); move(e) }} onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e) }}>
    <Photo src="/before-after.jpg" alt="Sofa before cleaning" className="absolute inset-y-0 left-0 h-full w-[200%] max-w-none object-cover object-left" />
    <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}><Photo src="/before-after.jpg" alt="Sofa after cleaning" className="absolute inset-y-0 right-0 h-full w-[200%] max-w-none object-cover object-right" /></div>
    <span className="absolute top-4 left-4 rounded-full bg-forest px-4 py-2 text-xs font-bold tracking-widest text-cream">BEFORE</span>
    <span className="absolute top-4 right-4 rounded-full bg-gold px-4 py-2 text-xs font-bold tracking-widest text-forest">AFTER</span>
    <span aria-hidden="true" className="absolute inset-y-0 w-1 -translate-x-1/2 border-r border-white bg-gold" style={{ left: `${position}%` }}><span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full border-2 border-white bg-gold font-bold whitespace-nowrap text-forest shadow-lg">← →</span></span>
    <input ref={slider} type="range" aria-label="Before and after comparison" className="sr-only" value={position} onChange={e => setPosition(Number(e.target.value))} />
  </div>
}
export default function App() {
  const [service, setService] = useState('')
  const [submitted, setSubmitted] = useState('')
  return <div id="top" className="bg-cream text-forest">
    <header className="sticky top-0 z-30 border-b border-forest/10 bg-cream">
      <div className={`${wrap} flex min-h-[76px] items-center justify-between gap-4`}>
        <a href="#top" aria-label="Sparx Cleaning Adelaide home"><Logo /></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex lg:gap-8">{[['Services', 'services'], ['Results', 'results'], ['Reviews', 'reviews'], ['Quote', 'quote']].map(([label, id]) => <a key={id} href={`#${id}`} className="grid min-h-11 place-items-center text-sm font-bold hover:underline">{label}</a>)}</nav>
        <a href="#quote" className={`${button} hidden bg-forest text-cream sm:inline-flex`}>Get a Free Quote <Icon name="arrow" size={16} /></a>
      </div>
    </header>
    <main>
      <section className="relative isolate overflow-hidden bg-forest text-cream">
        <div aria-hidden="true" className="absolute -right-24 -bottom-64 -z-10 size-[650px] rounded-full border border-gold/15 shadow-[0_0_0_35px_#fbbf2410,0_0_0_75px_#fbbf240b]" />
        <div className={`${wrap} grid items-center gap-12 py-14 lg:grid-cols-[1.03fr_1fr] lg:gap-14 lg:py-[76px]`}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-[#155942] px-3 py-2 text-xs font-bold sm:px-4 sm:text-sm"><span className="text-gold">★</span> 5.0 Google Rated <span className="text-gold">•</span> Glenside & Eastern Suburbs</div>
            <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.65rem,4.65vw,4.45rem)] leading-[1.02] font-semibold tracking-[-.045em]">Spotless Home Cleaning Across <em className="font-medium text-gold">Adelaide’s Eastern Suburbs</em></h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-sage">Reliable, detail-obsessed residential cleaning for busy families, professionals, and end-of-lease inspections in Glenside and surrounding suburbs.</p>
            <ul className="mt-6 grid gap-2.5 text-sm font-semibold">{['100% Bond-Back & Satisfaction Guarantee', 'Fully Insured & Police-Checked', 'Eco-Friendly, Pet-Safe Products'].map(item => <li key={item} className="flex items-center gap-3"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold text-forest"><Icon name="check" size={13} /></span>{item}</li>)}</ul>
            <div className="mt-8 flex flex-wrap gap-3"><a className={`${button} bg-gold text-[#173526] hover:bg-amber-300`} href="#quote">Request a Free Quote <Icon name="arrow" size={17} /></a><a className={`${button} border border-cream/50 hover:bg-[#155942]`} href="#results">See Before & After</a></div>
          </div>
          <figure className="relative mx-auto w-full max-w-[620px] lg:max-w-none">
            <div className="absolute inset-0 translate-x-2 translate-y-3 rounded-[26px] border border-gold/55 lg:translate-x-3" aria-hidden="true" />
            <Photo src="/job-1.jpg" alt="Freshly cleaned sofa in an Adelaide home" className="relative aspect-[1.14] w-full rounded-[26px] border border-cream/25 object-cover shadow-xl" />
            <figcaption className="absolute right-4 bottom-4 flex items-center gap-3 rounded-2xl border border-cream/35 bg-[#073f31]/90 px-4 py-3 backdrop-blur-md sm:right-6 sm:bottom-6"><span className="grid size-10 place-items-center rounded-full bg-gold text-forest"><Icon name="star" /></span><span><span className="block font-extrabold text-gold">5.0 ★★★★★</span><span className="block text-sm font-semibold">Rated by Glenside Locals</span></span></figcaption>
          </figure>
        </div>
      </section>
      <div className="border-b border-forest/10 bg-sage">
        <ul className={`${wrap} grid grid-cols-2 gap-y-4 py-5 md:grid-cols-4`}>{[['star', '5.0★ Google Rating'], ['shield', '100% Bond-Back Guarantee'], ['pin', 'Local Glenside Team'], ['calendar', 'Weekly, Fortnightly or One-Off']].map(([icon, text]) => <li key={text} className="flex items-center gap-2 px-1 text-sm font-bold md:justify-center md:border-r md:border-forest/15 md:last:border-0"><span className="shrink-0 text-[#995306]"><Icon name={icon} /></span>{text}</li>)}</ul>
      </div>
      <section id="services" className={`${wrap} py-16 lg:py-21`}>
        <Kicker>Our cleaning services</Kicker><h2 className={heading}>A clean for every kind of home.</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#36574c]">From weekly upkeep to a thorough move-out clean, we take care of the details so you don’t have to.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.map(([title, copy, value], i) => <article key={title} className={`flex flex-col rounded-2xl p-5 shadow-lg ${i === 2 ? 'bg-forest text-cream' : 'border border-[#e9e1d4] bg-cream'}`}>
          <div className="mb-5 flex items-center justify-between"><span className="rounded-full bg-[#fbe5a7] px-3 py-1 text-xs font-extrabold text-[#684002]">0{i + 1}</span><span className={i === 2 ? 'text-gold' : 'text-forest'}><Icon name={['home', 'star', 'key', 'drop'][i]} size={25} /></span></div>
          <h3 className="font-display text-2xl leading-tight font-semibold">{title}</h3><p className="mt-3 mb-4 text-sm leading-relaxed">{copy}</p><a href="#quote" onClick={() => { setService(value); setSubmitted('') }} className={`mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-extrabold hover:underline ${i === 2 ? 'text-gold' : ''}`}>Get a quote <Icon name="arrow" size={16} /></a>
        </article>)}</div>
      </section>
      <section id="results" className="bg-sage py-16 lg:py-21"><div className={wrap}>
        <div className="mb-8 text-center [&>p:first-child]:justify-center"><Kicker>Real results</Kicker><h2 className={heading}>See the Transformation</h2><p className="mt-4 text-sm">Drag the handle or use your arrow keys to compare the clean.</p></div>
        <Transformation />
      </div></section>
      <section className={`${wrap} py-16 lg:py-21`}><Kicker>From the neighbourhood</Kicker><h2 className={heading}>Recent Local Work</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{suburbs.map((suburb, i) => <figure key={suburb} className="relative overflow-hidden rounded-2xl shadow-lg"><Photo src={`/job-${i + 2}.jpg`} alt={`Recently cleaned ${i === 1 ? 'kitchen' : 'bathroom'} in ${suburb}`} className="aspect-[1.4] w-full object-cover" /><figcaption className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-cream px-3 py-2 text-sm font-bold"><Icon name="pin" size={16} />{suburb}, SA</figcaption></figure>)}</div></section>
      <section id="reviews" className="bg-sage py-16 lg:py-21"><div className={wrap}><Kicker>Google reviews</Kicker><h2 className={heading}>Loved by Adelaide locals.</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{reviews.map(([name, quote], i) => <figure key={name} className="flex flex-col rounded-2xl bg-cream p-6 shadow-lg"><div className="flex items-center justify-between"><span className="tracking-widest text-[#995306]" aria-label="5 out of 5 stars">★★★★★</span><span aria-label="Google" className="grid size-8 place-items-center rounded-full bg-sage font-extrabold">G</span></div><blockquote className="mt-4 mb-6 text-base leading-relaxed">“{quote}”</blockquote><figcaption className="mt-auto text-sm"><strong className="block">{name}</strong>{suburbs[i]}, SA</figcaption></figure>)}</div></div></section>
      <section id="quote" className="bg-forest py-16 text-cream lg:py-21"><div className={`${wrap} grid items-start gap-10 md:grid-cols-[.85fr_1.15fr] lg:gap-20`}>
        <div className="md:pt-6"><div className="text-gold"><Kicker>Free cleaning quote</Kicker></div><h2 className={heading}>Let’s get your home sparkling.</h2><p className="mt-5 max-w-md leading-relaxed">Tell us what needs cleaning and where you’re based. We cover Glenside, Norwood, Burnside, Unley, Toorak Gardens, Prospect and nearby suburbs.</p></div>
        <div className="rounded-2xl bg-cream p-6 text-forest shadow-xl sm:p-8">
          {submitted ? <div role="status"><h3 className="font-display text-3xl">Thanks, {submitted}.</h3><p className="mt-3 text-sm">Your details were captured in this preview only. Nothing was sent to Sparx Cleaning Adelaide.</p><button className={`${button} mt-5 bg-forest text-cream`} onClick={() => setSubmitted('')}>Start another quote</button></div> :
          <form onSubmit={e => { e.preventDefault(); setSubmitted(String(new FormData(e.currentTarget).get('name')).trim() || 'there') }} className="grid gap-4 sm:grid-cols-2">
            <h3 className="font-display text-3xl font-semibold sm:col-span-2">Request your free quote</h3>
            <label className="text-sm font-bold">Name<input className={field} name="name" autoComplete="name" required /></label>
            <label className="text-sm font-bold">Suburb<input className={field} name="suburb" autoComplete="address-level2" required /></label>
            <label className="text-sm font-bold">Service Type<select className={field} required value={service} onChange={e => setService(e.target.value)}><option value="">Select a service</option>{services.map(([, , value]) => <option key={value}>{value}</option>)}</select></label>
            <label className="text-sm font-bold">Phone or Email<input className={field} name="contact" required /></label>
            <label className="text-sm font-bold sm:col-span-2">Notes <span className="font-normal">(optional)</span><textarea className={field} rows={3} name="notes" placeholder="Anything you’d like us to know?" /></label>
            <p className="text-sm sm:col-span-2">Preview only. This form won’t send your details.</p>
            <button className={`${button} bg-forest text-cream sm:col-span-2`}>Request a Free Quote <Icon name="arrow" size={17} /></button>
          </form>}
        </div>
      </div></section>
    </main>
    <footer className={`${wrap} flex flex-wrap items-start justify-between gap-6 pt-9 pb-28 md:pb-9`}><a href="#top"><Logo /></a><div className="text-sm leading-relaxed"><p className="font-bold">11 L'Estrange St, Glenside SA 5065</p><p>Servicing Glenside, Norwood, Burnside, Unley & Greater Adelaide.</p></div></footer>
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-forest/10 bg-cream px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] md:hidden"><a href="#quote" className={`${button} w-full bg-gold text-[#173526]`}>Get Your Free Cleaning Quote <Icon name="arrow" size={17} /></a></div>
  </div>
}
