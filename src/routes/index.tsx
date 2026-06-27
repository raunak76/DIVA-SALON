import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone, MapPin, Clock, Star, Menu, X, ArrowUp, MessageCircle,
  Scissors, Sparkles, Heart, Crown, Brush, Hand, Flower2, Wand2,
  Instagram, Facebook, Globe, ChevronRight, Award, ShieldCheck,
  Smile, BadgeCheck, Mail,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diva Cuts Color Style — Luxury Beauty Salon in Hajipur" },
      { name: "description", content: "Premium beauty salon in Hajipur. Hair, skin, bridal makeup & grooming. ⭐ 5.0 rated. Book your appointment today — +91 70045 94844." },
      { property: "og:title", content: "Diva Cuts Color Style — Luxury Beauty Salon" },
      { property: "og:description", content: "Luxury Hair • Skin • Makeup • Grooming in Hajipur, Bihar." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80" },
      { property: "og:url", content: "/" },
    ],
  }),
  component: Home,
});

const PHONE = "+917004594844";
const PHONE_DISPLAY = "+91 70045 94844";
const WHATSAPP = "917004594844";
const ADDRESS = "Next Building, Punjab National Bank, Near Umesh Cinema Road, Hajipur, Bihar - 844101";
const MAP_EMBED = "https://www.google.com/maps?q=Punjab+National+Bank+Umesh+Cinema+Road+Hajipur+Bihar&output=embed";
const MAP_LINK = "https://www.google.com/maps/dir/?api=1&destination=Punjab+National+Bank+Umesh+Cinema+Road+Hajipur+Bihar";

const img = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const HERO_IMG = img("photo-1560066984-138dadb4c035", 1800);

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const SERVICE_CATEGORIES = [
  {
    title: "Hair Services",
    icon: Scissors,
    image: img("photo-1562322140-8baeececf3df"),
    items: ["Haircut", "Hair Styling", "Hair Coloring", "Hair Straightening", "Hair Treatments", "Blow Dry", "Buzz Cut", "Scissor Cut", "Razor Cut", "Children Haircut", "Long Hair Styling", "Curly Hair Styling"],
  },
  {
    title: "Beard & Grooming",
    icon: Wand2,
    image: img("photo-1503951914875-452162b0f3f1"),
    items: ["Beard Trim", "Beard Conditioning", "Beard Dye", "Shaving", "Straight Razor Shave"],
  },
  {
    title: "Beauty & Skin",
    icon: Sparkles,
    image: img("photo-1570172619644-dfd03ed5d881"),
    items: ["Facials", "Skin Care", "Acne Treatment", "Waxing", "Brazilian Waxing", "Body Waxing", "Eyebrow Threading", "Eyebrow Shaping", "Eyelash Extensions", "Hair Threading"],
  },
  {
    title: "Massage",
    icon: Hand,
    image: img("photo-1544161515-4ab6ce6db874"),
    items: ["Full Body Machine Massage", "Relaxing Therapy", "De-stress Treatment"],
  },
  {
    title: "Bridal & Makeup",
    icon: Crown,
    image: img("photo-1487412947147-5cebf100ffc2"),
    items: ["Bridal Makeup", "Party Makeup", "Bridal Hair Styling", "Engagement Look", "Reception Look"],
  },
  {
    title: "Premium Packages",
    icon: Flower2,
    image: img("photo-1604654894610-df63bc536371"),
    items: ["Manicure", "Pedicure", "Groom Packages", "Bride Packages", "Pre-wedding Glow"],
  },
];

const GALLERY = [
  "photo-1560066984-138dadb4c035",
  "photo-1562322140-8baeececf3df",
  "photo-1522337360788-8b13dee7a37e",
  "photo-1487412947147-5cebf100ffc2",
  "photo-1570172619644-dfd03ed5d881",
  "photo-1503951914875-452162b0f3f1",
  "photo-1521590832167-7bcbfaa6381f",
  "photo-1604654894610-df63bc536371",
  "photo-1519014816548-bf5fe059798b",
  "photo-1544161515-4ab6ce6db874",
  "photo-1598440947619-2c35fc9aa908",
  "photo-1583241800698-9c2e0e9c0c44",
  "photo-1595476108010-b4d1f102b1b1",
  "photo-1559599101-f09722fb4948",
  "photo-1607779097040-26e80aa78e66",
  "photo-1633681926022-84c23e8cb2d6",
  "photo-1616394584738-fc6e612e71b9",
  "photo-1571875257727-256c39da42af",
];

const WHY = [
  { icon: Award, t: "Premium Products" },
  { icon: BadgeCheck, t: "Certified Professionals" },
  { icon: Crown, t: "Luxury Experience" },
  { icon: Heart, t: "Affordable Packages" },
  { icon: ShieldCheck, t: "Clean & Hygienic" },
  { icon: Smile, t: "Friendly Staff" },
  { icon: Sparkles, t: "Latest Trends" },
  { icon: Brush, t: "Custom Beauty Plans" },
];

const HIGHLIGHTS = [
  "Experienced Staff",
  "Premium Products",
  "Hygienic Environment",
  "Affordable Pricing",
  "100% Customer Satisfaction",
];

const REVIEWS = [
  { name: "Priya Sharma", text: "I visited yesterday for a haircut and absolutely loved the experience. The staff was so warm and professional.", role: "Haircut & Styling" },
  { name: "Ananya Kumari", text: "Well spoken staff and excellent service. My bridal makeup was beyond beautiful — exactly the look I dreamed of.", role: "Bridal Makeup" },
  { name: "Riya Verma", text: "The salon is clean, hygienic, and has a relaxing environment. Best facial I've had in Hajipur!", role: "Facial & Skin Care" },
];

function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Navbar scrolled={scrolled} open={menuOpen} setOpen={setMenuOpen} />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <WhyUs />
      <Gallery onOpen={setLightbox} />
      <Reviews />
      <Booking />
      <Location />
      <Contact />
      <Footer />
      <FloatingActions />
      <BackToTop visible={scrolled} />
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-up"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <img src={lightbox} alt="Gallery" className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-luxe" />
        </div>
      )}
    </div>
  );
}

function Navbar({ scrolled, open, setOpen }: { scrolled: boolean; open: boolean; setOpen: (b: boolean) => void }) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5 min-w-0">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-gold text-white shadow-luxe">
            <Crown size={20} />
          </span>
          <span className="flex flex-col leading-tight min-w-0">
            <span className={`font-display text-base sm:text-lg font-semibold tracking-tight truncate ${scrolled ? "text-foreground" : "text-white"}`}>
              Diva Cuts
            </span>
            <span className={`text-[10px] uppercase tracking-[0.22em] ${scrolled ? "text-muted-foreground" : "text-white/70"}`}>
              Color · Style
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-sm font-medium transition-colors hover:text-gold ${
                scrolled ? "text-foreground/80" : "text-white/90"
              }`}
            >
              {n.label}
            </a>
          ))}
          <a
            href="#booking"
            className="rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-[1.03]"
          >
            Book Now
          </a>
        </nav>
        <button
          onClick={() => setOpen(!open)}
          className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${
            scrolled ? "bg-foreground/5 text-foreground" : "bg-white/15 text-white"
          }`}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden">
          <div className="mx-4 mb-3 rounded-3xl glass shadow-luxe p-5 animate-fade-up">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3 text-base font-medium text-foreground border-b border-border last:border-0"
              >
                {n.label}
                <ChevronRight size={16} className="text-gold" />
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-full bg-gradient-gold py-3 text-center text-sm font-semibold text-white"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={HERO_IMG}
        alt="Luxury salon interior"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,15,20,0.55),rgba(20,15,20,0.85))]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,90,0.25),transparent_55%)]" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pt-28 pb-20 lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white">
            <Sparkles size={14} className="text-gold" />
            Luxury Beauty Salon · Hajipur
          </div>
          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Transform Your Beauty
            <span className="block text-gradient-gold">With Confidence</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-white/80 sm:text-lg">
            Luxury Hair · Skin · Makeup · Grooming. Where every visit feels like a celebration of you.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#booking" className="rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-[1.03]">
              Book Appointment
            </a>
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full glass-dark px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15">
              <Phone size={16} /> Call Now
            </a>
            <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
              View Services
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} className="fill-[var(--gold)] text-[var(--gold)]" />
                ))}
              </div>
              <div className="text-white">
                <div className="text-lg font-semibold">5.0 Rating</div>
                <div className="text-xs text-white/70">59+ Happy Customers</div>
              </div>
            </div>
            <div className="hidden h-10 w-px bg-white/20 sm:block" />
            <div className="flex items-center gap-3 text-white">
              <Clock size={18} className="text-gold" />
              <div>
                <div className="text-sm font-semibold">Open Daily</div>
                <div className="text-xs text-white/70">8:00 AM – 9:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-white/60 animate-float">
        Scroll
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Hair Coloring", "Bridal Makeup", "Luxury Facials", "Hair Spa", "Manicure", "Pedicure", "Threading", "Beard Grooming"];
  return (
    <div className="border-y border-border bg-gradient-rose py-4 overflow-hidden">
      <div className="flex animate-[shimmer_30s_linear_infinite] whitespace-nowrap gap-12">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="font-display text-lg italic text-foreground/70">
            ✦ {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-center">
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-rose opacity-60 blur-2xl" />
          <div className="grid grid-cols-2 gap-4">
            <img loading="lazy" src={img("photo-1521590832167-7bcbfaa6381f")} alt="Salon interior" className="aspect-[3/4] w-full rounded-3xl object-cover shadow-luxe hover-lift" />
            <div className="space-y-4 pt-10">
              <img loading="lazy" src={img("photo-1562322140-8baeececf3df")} alt="Hair styling" className="aspect-square w-full rounded-3xl object-cover shadow-soft hover-lift" />
              <img loading="lazy" src={img("photo-1570172619644-dfd03ed5d881")} alt="Facial" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft hover-lift" />
            </div>
          </div>
        </div>

        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-gold">About Us</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Welcome to <span className="text-gradient-gold">Diva Cuts Color Style</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            At Diva Cuts Color Style, we believe every customer deserves premium beauty care. From stylish haircuts and
            luxurious hair coloring to skincare, bridal makeup and professional grooming, our experienced team ensures
            every visit leaves you looking — and feeling — your absolute best.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((h) => (
              <div key={h} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft hover-lift">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-gold text-white">
                  <BadgeCheck size={16} />
                </span>
                <span className="text-sm font-medium">{h}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#booking" className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:opacity-90">
              Book Your Visit
            </a>
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 text-sm font-semibold hover:bg-foreground/5">
              <Phone size={16} /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-gradient-to-b from-secondary/40 to-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader eyebrow="Our Services" title="Crafted For Your Glow" subtitle="A complete menu of luxury beauty treatments — hair, skin, bridal and grooming — delivered by certified professionals." />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <article
                key={cat.title}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft hover-lift"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    loading="lazy"
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-gradient-gold text-white shadow-luxe">
                    <Icon size={18} />
                  </div>
                  <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl text-white">
                    {cat.title}
                  </h3>
                </div>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 p-6">
                  {cat.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-foreground/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="px-6 pb-6">
                  <a href="#booking" className="inline-flex items-center gap-1 text-sm font-semibold text-gold hover:gap-2 transition-all">
                    Book this service <ChevronRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--pink-soft),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader eyebrow="Why Choose Us" title="The Diva Difference" subtitle="Eight reasons our clients keep coming back." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <div
                key={w.t}
                className="group rounded-3xl border border-border bg-card p-7 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-luxe"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-gold text-white shadow-luxe transition-transform group-hover:scale-110">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg">{w.t}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Gallery({ onOpen }: { onOpen: (src: string) => void }) {
  return (
    <section id="gallery" className="bg-foreground/[0.02] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader eyebrow="Gallery" title="Moments of Transformation" subtitle="Real work, real glow. Click any image to view full size." />
        <div className="mt-14 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {GALLERY.map((id, i) => {
            const src = img(id, 800);
            return (
              <button
                key={id + i}
                onClick={() => onOpen(src.replace("w=800", "w=1600"))}
                className="group block w-full overflow-hidden rounded-3xl shadow-soft hover-lift"
              >
                <img
                  loading="lazy"
                  src={src}
                  alt={`Salon work ${i + 1}`}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader eyebrow="Reviews" title="Loved by Our Clients" subtitle="⭐ 5.0 from 59+ happy customers on Google." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <article
              key={r.name}
              className="relative rounded-3xl border border-border bg-card p-8 shadow-soft hover-lift"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="absolute -top-5 left-8 grid h-10 w-10 place-items-center rounded-full bg-gradient-gold text-white shadow-luxe text-xl font-display">
                "
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-[var(--gold)] text-[var(--gold)]" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-rose font-display text-foreground">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [sent, setSent] = useState(false);
  const services = SERVICE_CATEGORIES.flatMap((c) => c.items);

  return (
    <section id="booking" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-foreground">
        <img
          loading="lazy"
          src={img("photo-1487412947147-5cebf100ffc2", 1600)}
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/80" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:items-center">
        <div className="text-white">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">Appointments</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Reserve Your <span className="text-gradient-gold">Diva Moment</span>
          </h2>
          <p className="mt-5 text-white/75 max-w-md">
            Tell us what you'd love and we'll confirm your slot. For instant booking, call or WhatsApp us.
          </p>
          <div className="mt-8 space-y-4">
            <a href={`tel:${PHONE}`} className="flex items-center gap-4 glass-dark rounded-2xl p-4 hover:bg-white/10">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-gold"><Phone size={18} /></span>
              <div><div className="text-xs uppercase tracking-widest text-white/60">Call</div><div className="font-semibold">{PHONE_DISPLAY}</div></div>
            </a>
            <a href={`https://wa.me/${WHATSAPP}?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Diva%20Cuts.`} target="_blank" rel="noreferrer" className="flex items-center gap-4 glass-dark rounded-2xl p-4 hover:bg-white/10">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-gold"><MessageCircle size={18} /></span>
              <div><div className="text-xs uppercase tracking-widest text-white/60">WhatsApp</div><div className="font-semibold">Chat & Book Instantly</div></div>
            </a>
            <div className="flex items-center gap-4 glass-dark rounded-2xl p-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-gold"><Clock size={18} /></span>
              <div><div className="text-xs uppercase tracking-widest text-white/60">Open Daily</div><div className="font-semibold">8:00 AM – 9:00 PM</div></div>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-3xl glass shadow-luxe p-6 sm:p-8"
        >
          {sent ? (
            <div className="py-10 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-gold text-white shadow-luxe">
                <BadgeCheck size={28} />
              </div>
              <h3 className="mt-5 font-display text-2xl">Thank You!</h3>
              <p className="mt-2 text-sm text-muted-foreground">We've received your request. Our team will reach out shortly to confirm your appointment.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-6 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-white">
                Book Another
              </button>
            </div>
          ) : (
            <>
              <h3 className="font-display text-2xl">Book Appointment</h3>
              <p className="mt-1 text-sm text-muted-foreground">We'll confirm within 1 hour.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" className="sm:col-span-2" />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-foreground/70">Service</label>
                  <select required className="rounded-xl border border-border bg-white/70 px-4 py-3 text-sm outline-none focus:border-gold">
                    <option value="">Select a service</option>
                    {services.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <Field label="Preferred Date" name="date" type="date" required />
                <Field label="Preferred Time" name="time" type="time" required />
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-foreground/70">Message</label>
                  <textarea rows={3} placeholder="Tell us about your look..." className="rounded-xl border border-border bg-white/70 px-4 py-3 text-sm outline-none focus:border-gold resize-none" />
                </div>
              </div>
              <button type="submit" className="mt-6 w-full rounded-full bg-gradient-gold py-3.5 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-[1.01]">
                Book Appointment
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, className = "" }: { label: string; name: string; type?: string; required?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-xs font-semibold uppercase tracking-wider text-foreground/70">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-xl border border-border bg-white/70 px-4 py-3 text-sm outline-none focus:border-gold"
      />
    </div>
  );
}

function Location() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader eyebrow="Visit Us" title="Find Diva Cuts" subtitle="In the heart of Hajipur — easy to find, lovely to visit." />
        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <div className="overflow-hidden rounded-3xl border border-border shadow-luxe lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <iframe
              src={MAP_EMBED}
              title="Diva Cuts location"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="lg:col-span-2 grid gap-5">
            <InfoCard icon={MapPin} title="Address" lines={[ADDRESS]} />
            <InfoCard icon={Phone} title="Phone" lines={[PHONE_DISPLAY]} link={`tel:${PHONE}`} />
            <InfoCard icon={Clock} title="Open Hours" lines={["Mon – Sun", "8:00 AM – 9:00 PM"]} />
            <a href={MAP_LINK} target="_blank" rel="noreferrer" className="rounded-2xl bg-gradient-gold p-5 text-center text-sm font-semibold text-white shadow-luxe hover:scale-[1.02] transition-transform">
              Get Directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, title, lines, link }: { icon: any; title: string; lines: string[]; link?: string }) {
  const Inner = (
    <div className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft hover-lift">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-gold text-white"><Icon size={18} /></span>
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</div>
        {lines.map((l) => <div key={l} className="text-sm text-foreground/90">{l}</div>)}
      </div>
    </div>
  );
  return link ? <a href={link}>{Inner}</a> : Inner;
}

function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-br from-secondary/40 to-background py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 rounded-[2.5rem] bg-foreground p-10 text-background shadow-luxe lg:grid-cols-3 lg:p-14 lg:items-center">
          <div className="lg:col-span-2">
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Get in touch</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Let's create your next look.</h2>
            <p className="mt-3 text-background/70 max-w-lg">Reach out on any channel — we'd love to hear from you.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <SocialIcon href={`https://wa.me/${WHATSAPP}`} label="WhatsApp"><MessageCircle size={18} /></SocialIcon>
            <SocialIcon href="https://instagram.com" label="Instagram"><Instagram size={18} /></SocialIcon>
            <SocialIcon href="https://facebook.com" label="Facebook"><Facebook size={18} /></SocialIcon>
            <SocialIcon href={MAP_LINK} label="Google"><Globe size={18} /></SocialIcon>
            <SocialIcon href={`tel:${PHONE}`} label="Call"><Phone size={18} /></SocialIcon>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-background hover:bg-gradient-gold transition-all">
      {children}
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-gold text-white shadow-luxe"><Crown size={20} /></span>
              <div>
                <div className="font-display text-lg">Diva Cuts Color Style</div>
                <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Luxury Beauty Salon</div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm text-muted-foreground">
              Premium beauty salon in Hajipur — hair, skin, bridal makeup and grooming with a luxury touch. ⭐ 5.0 rated by 59+ happy customers.
            </p>
          </div>
          <div>
            <h4 className="font-display text-base">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-gold">{n.label}</a></li>)}
              <li><a href="#booking" className="hover:text-gold">Book Appointment</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-base">Reach Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2"><MapPin size={16} className="shrink-0 text-gold mt-0.5" /><span>{ADDRESS}</span></li>
              <li className="flex gap-2"><Phone size={16} className="shrink-0 text-gold mt-0.5" /><a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a></li>
              <li className="flex gap-2"><Clock size={16} className="shrink-0 text-gold mt-0.5" />Open Daily · 8 AM – 9 PM</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Diva Cuts Color Style. All rights reserved.</span>
          <span className="flex gap-4">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${WHATSAPP}?text=Hi%20Diva%20Cuts%2C%20I%27d%20like%20to%20book%20an%20appointment.`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-luxe hover:scale-110 transition-transform animate-float"
      >
        <MessageCircle size={22} />
      </a>
      <a
        href={`tel:${PHONE}`}
        aria-label="Call"
        className="grid h-14 w-14 place-items-center rounded-full bg-gradient-gold text-white shadow-luxe hover:scale-110 transition-transform"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}

function BackToTop({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-5 left-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-foreground text-background shadow-luxe hover:scale-110 transition-transform"
    >
      <ArrowUp size={18} />
    </button>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</span>
      <h2 className="mt-3 font-display text-4xl sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
