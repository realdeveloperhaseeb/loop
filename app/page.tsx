import Image from "next/image";
import Header from "@/components/Header";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";

/* ----------------------------- Data ----------------------------- */

const PROGRAMS = [
  {
    img: "/images/program-1.jpg",
    title: "Online AI Trainings",
    desc: "Live, instructor-led online courses on the practical application of AI across business functions.",
  },
  {
    img: "/images/program-2.jpg",
    title: "In-person AI Trainings",
    desc: "Hands-on, in-person workshops that turn AI theory into job-ready, applied skills.",
  },
  {
    img: "/images/program-3.jpg",
    title: "GoHighLevel Certification",
    desc: "The AI-Automation Engine — become a certified GoHighLevel automation professional.",
  },
  {
    img: "/images/program-4.jpg",
    title: "Corporate Training Programmes",
    desc: "Tailored upskilling for teams in the public and private sector to deploy AI at scale.",
  },
  {
    img: "/images/program-5.jpg",
    title: "Custom Training Programmes",
    desc: "Bespoke curricula built around your organisation's goals, tools, and industry.",
  },
  {
    img: "/images/program-6.jpg",
    title: "AI Innovation Lab",
    desc: "Industry-ready projects and a launchpad to build real-world AI solutions.",
  },
];

const JOURNEY = [
  {
    step: "01",
    title: "Understanding AI",
    desc: "Build a solid foundation — grasp what AI is, how it works, and where it creates value.",
  },
  {
    step: "02",
    title: "Preparing for AI",
    desc: "Ready your data, processes, and mindset to adopt AI with confidence.",
  },
  {
    step: "03",
    title: "Using AI",
    desc: "Apply AI tools to real workflows in business, finance, healthcare, and education.",
  },
  {
    step: "04",
    title: "Building AI Solutions",
    desc: "Design and ship industry-ready AI solutions that solve genuine problems.",
  },
];

const TESTIMONIALS = [
  {
    img: "/images/lisa.jpg",
    name: "Lisa Canning",
    role: "CEO at SalesMaven.io",
    quote:
      "Awesome training partner for our US program. Effective, hard working, connected — this organization is doing a great job.",
  },
  {
    img: "/images/ayesha.jpg",
    name: "Ayesha Zaman",
    role: "Founder at Skills Gala",
    quote:
      "Great initiative — it shows the responsibility of Pakistani youth towards their people! Best of luck!",
  },
  {
    img: "/images/mohsin.jpg",
    name: "Mohsin Ali Shaukat",
    role: "Lead Trainer / Coach at ESF",
    quote:
      "A great platform to learn from. They work for a cause — not just to earn, but to train people how to earn and grow. Truly doing well for those who want to improve their lives.",
  },
];

const DEVELOPMENT = [
  {
    title: "Personal Development",
    desc: "Unlock your potential and achieve your personal and professional goals.",
    icon: (
      <path d="M12 2a5 5 0 0 0-5 5c0 2.5 2 4 2 6h6c0-2 2-3.5 2-6a5 5 0 0 0-5-5ZM9 19h6M10 22h4" />
    ),
  },
  {
    title: "Professional Development",
    desc: "Future-proof your career with in-demand skills and knowledge.",
    icon: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
  },
  {
    title: "Skills Development",
    desc: "Master the skills you need to succeed and thrive in today's job market.",
    icon: (
      <>
        <path d="m12 2 2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6L5.7 21l2.3-7.2-6-4.4h7.6Z" />
      </>
    ),
  },
];

const STATS = [
  { end: 30, suffix: "+", label: "Programs" },
  { end: 1000, suffix: "+", label: "Trained Resources" },
  { end: 50, suffix: "+", label: "Industry Experts" },
  { end: 18, suffix: "+", label: "Educational Collaborations" },
];

const BLOG = [
  {
    img: "/images/blog-1.jpg",
    tag: "Artificial Intelligence",
    title:
      "Stages of the Human Brain in the Creation of Artificial Intelligence: Foundation of AI",
    desc: "Explore how foundational principles of the human brain shape the way modern AI systems learn and reason.",
  },
  {
    img: "/images/blog-2.jpg",
    tag: "AI Automation",
    title: "GoHighLevel Services on Fiverr",
    desc: "A practical look at offering GoHighLevel automation services and building a freelance income stream.",
  },
];

const LOGO_COUNT = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

/* ----------------------------- Page ----------------------------- */

export default function Home() {
  return (
    <>
      <Header />
      <Reveal />
      <main id="top">
        {/* ===================== HERO ===================== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#04261d] via-[#06392b] to-[#017a53] pt-[78px] text-white">
          <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:30px_30px]" />
          <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-[120px]" />
          <div className="container-x relative grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.18em]">
                <span className="h-2 w-2 rounded-full bg-accent" /> Applied AI ·
                Pakistan
              </span>
              <h1 className="mt-6 text-[2.75rem] font-extrabold leading-[1.05] tracking-tight sm:text-[3.5rem] lg:text-[4.25rem]">
                Application of{" "}
                <span className="bg-gradient-to-r from-white to-accent-light bg-clip-text text-transparent">
                  Artificial Intelligence
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-xl font-semibold text-white/90 sm:text-2xl">
                Upskilling with AI for professionals in the public &amp; private
                sector.
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
                We help industries train professional resources in the
                application of AI across business intelligence, business
                processes, healthcare, finance, and education.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#programs"
                  className="btn-primary bg-white !text-accent-dark hover:bg-white/90"
                >
                  Explore Programs
                </a>
                <a
                  href="#contact"
                  className="btn-outline border-white/70 text-white hover:bg-white hover:text-accent-dark"
                >
                  Talk to Us
                </a>
              </div>
            </div>

            <div className="relative animate-fade-up [animation-delay:150ms]">
              <div className="absolute -inset-3 -rotate-2 rounded-[2.25rem] bg-white/[0.07] backdrop-blur-sm" />
              <Image
                src="/images/hero.jpg"
                alt="Professionals applying Artificial Intelligence"
                width={1024}
                height={706}
                priority
                className="relative animate-float rounded-[2rem] border border-white/20 shadow-2xl"
              />
            </div>
          </div>

          {/* Stat strip */}
          <div className="relative border-t border-white/10 bg-black/10 backdrop-blur-sm">
            <div className="container-x grid gap-8 py-8 sm:grid-cols-2">
              <div className="flex items-start gap-4">
                <span className="text-4xl font-bold text-white">71%</span>
                <p className="pt-1 text-sm text-white/80">
                  of companies are already using AI and 22% are planning to do so
                  within the next 12 months.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-4xl font-bold text-white">52%</span>
                <p className="pt-1 text-sm text-white/80">
                  of companies report that a shortage of skilled talent is the
                  biggest barrier to implementing AI at scale.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== ABOUT ===================== */}
        <section id="about" className="py-24">
          <div className="container-x grid items-center gap-14 lg:grid-cols-2">
            <div className="reveal relative order-2 lg:order-1">
              <div className="absolute -left-5 -top-5 -z-10 h-full w-full rounded-[2rem] bg-accent-light" />
              <Image
                src="/images/who-we-are.jpg"
                alt="The LOOP team"
                width={600}
                height={600}
                className="rounded-[2rem] shadow-xl"
              />
            </div>
            <div className="reveal order-1 lg:order-2" data-delay="120">
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-title mt-5">
                Pioneers in digital literacy for digital entrepreneurs in
                Pakistan
              </h2>
              <p className="mt-6 text-xl leading-relaxed text-ink/70">
                Our social campaigns are truly based on real-time solutions to
                the problems faced by our youth in economic empowerment. We
                strongly believe that our programs will empower not only our
                youth but our industry, SMEs, and women entrepreneurs as well —
                creating ripples that spell progress not just for individuals,
                but for the country.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Industry-ready projects",
                  "Hands-on training",
                  "Real economic empowerment",
                  "Women & youth focused",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-lg text-ink/80"
                  >
                    <CheckIcon />
                    <span className="font-medium">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#programs" className="btn-primary mt-8">
                Explore More
              </a>
            </div>
          </div>
        </section>

        {/* ===================== PROGRAMS ===================== */}
        <section id="programs" className="bg-accent-light/40 py-24">
          <div className="container-x">
            <div className="reveal mx-auto max-w-2xl text-center">
              <span className="eyebrow">Our Trainings &amp; Programs</span>
              <h2 className="section-title mt-5">
                Transformative trainings &amp; programs for life mastery
              </h2>
              <p className="mt-5 text-xl text-ink/70">
                Empower your journey with programs designed to take you from
                understanding AI to building real-world AI solutions.
              </p>
            </div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {PROGRAMS.map((p, i) => (
                <article
                  key={p.title}
                  data-delay={i * 90}
                  className="reveal group overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_64px_rgba(1,154,105,0.2)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.img}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[600ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-ink">{p.title}</h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-ink/65">
                      {p.desc}
                    </p>
                    <a
                      href="#contact"
                      className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-accent transition-all group-hover:gap-3 group-hover:text-accent-dark"
                    >
                      Learn more <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== JOURNEY ===================== */}
        <section className="py-24">
          <div className="container-x">
            <div className="reveal mx-auto max-w-2xl text-center">
              <span className="eyebrow">What&apos;s your main learning goal?</span>
              <h2 className="section-title mt-5">The AI learning journey</h2>
              <p className="mt-5 text-xl text-ink/70">
                A clear, four-stage path that meets you where you are and takes
                you where you want to be.
              </p>
            </div>

            <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {JOURNEY.map((j, i) => (
                <div
                  key={j.step}
                  data-delay={i * 110}
                  className="card reveal group relative"
                >
                  <span className="text-6xl font-extrabold text-accent/15 transition-colors group-hover:text-accent/30">
                    {j.step}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-ink">{j.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink/65">
                    {j.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== TESTIMONIALS ===================== */}
        <section className="bg-ink py-24 text-white">
          <div className="container-x">
            <div className="reveal mx-auto max-w-2xl text-center">
              <span className="eyebrow bg-white/10 text-accent">
                Hear from our clients
              </span>
              <h2 className="section-title mt-5 text-white">
                Our clients love working with us
              </h2>
              <p className="mt-5 text-xl text-white/70">
                Just read what they have to say.
              </p>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {TESTIMONIALS.map((t, i) => (
                <figure
                  key={t.name}
                  data-delay={i * 110}
                  className="reveal flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-9 transition-colors hover:border-accent/40 hover:bg-white/[0.06]"
                >
                  <QuoteIcon />
                  <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-white/85">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
                    <Image
                      src={t.img}
                      alt={t.name}
                      width={56}
                      height={56}
                      className="rounded-full object-cover ring-2 ring-accent/40"
                      style={{ height: 56, width: 56 }}
                    />
                    <div>
                      <p className="text-lg font-semibold text-white">
                        {t.name}
                      </p>
                      <p className="text-[15px] text-white/60">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== GUIDE / BOOK ===================== */}
        <section className="py-24">
          <div className="container-x">
            <div className="reveal grid items-center gap-12 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-accent-light to-white p-8 ring-1 ring-accent/10 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
              <div className="flex justify-center">
                <Image
                  src="/images/book.jpg"
                  alt="A Guide for Digital Entrepreneurs in eCommerce"
                  width={300}
                  height={400}
                  className="w-56 rotate-[-4deg] rounded-xl shadow-2xl transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] lg:w-72"
                />
              </div>
              <div>
                <span className="eyebrow">Free Resource</span>
                <h2 className="section-title mt-5">
                  A Guide for Digital Entrepreneurs in eCommerce
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink/70">
                  This comprehensive guide is designed to empower entrepreneurs
                  to launch and grow a successful digital business — focusing on
                  the flourishing eCommerce model, a proven path to generating
                  passive income. From foundational strategies to advanced growth
                  techniques, it provides a roadmap for success.
                </p>
                <p className="mt-4 text-lg font-semibold text-accent-dark">
                  — Faiza Khalid
                </p>
                <a href="#contact" className="btn-primary mt-7">
                  <DownloadIcon /> Download the Guide
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== DEVELOPMENT ===================== */}
        <section className="bg-accent-light/40 py-24">
          <div className="container-x">
            <div className="reveal mx-auto max-w-2xl text-center">
              <span className="eyebrow">Roadmap to Success</span>
              <h2 className="section-title mt-5">
                Get a roadmap to success with professional growth
              </h2>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {DEVELOPMENT.map((d, i) => (
                <div
                  key={d.title}
                  data-delay={i * 110}
                  className="card reveal group text-center"
                >
                  <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/30 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                    <svg
                      width="34"
                      height="34"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {d.icon}
                    </svg>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-ink">{d.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink/65">
                    {d.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== COUNTERS ===================== */}
        <section className="bg-gradient-to-r from-accent-dark to-accent py-16 text-white">
          <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} className="reveal text-center" data-delay={i * 90}>
                <p className="text-5xl font-extrabold sm:text-6xl">
                  <Counter end={s.end} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-[15px] font-semibold uppercase tracking-[0.15em] text-white/80">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== AI INNOVATION LAB ===================== */}
        <section id="lab" className="py-24">
          <div className="container-x grid items-center gap-14 lg:grid-cols-2">
            <div className="reveal">
              <span className="eyebrow">AI Innovation Lab</span>
              <h2 className="section-title mt-5">
                Where ideas become industry-ready AI solutions
              </h2>
              <p className="mt-6 text-xl leading-relaxed text-ink/70">
                Our AI Innovation Lab is a launchpad for learners and teams to
                move from concept to deployment. We pair hands-on training with
                real, industry-ready projects so resources are equipped to build
                solutions that create measurable impact across business,
                healthcare, finance, and education.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Mentored, project-based learning",
                  "Real client problems, real outcomes",
                  "A bridge between industry and equipped talent",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-lg text-ink/80"
                  >
                    <CheckIcon /> <span className="font-medium">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-primary mt-9">
                Partner with the Lab
              </a>
            </div>
            <div className="reveal relative" data-delay="120">
              <div className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-[2rem] bg-accent-light" />
              <Image
                src="/images/lab.jpg"
                alt="AI Innovation Lab"
                width={1536}
                height={857}
                className="rounded-[2rem] shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* ===================== COMMUNITY ===================== */}
        <section className="bg-accent-light/40 py-24">
          <div className="container-x">
            <div className="reveal mx-auto max-w-2xl text-center">
              <span className="eyebrow">Connect</span>
              <h2 className="section-title mt-5">Join our community</h2>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {[
                {
                  img: "/images/community-youth.jpg",
                  title: "Our Youth Connected with Us",
                  desc: "Join our community of youth to connect with more industry experts & opportunities.",
                  cta: "Click here",
                },
                {
                  img: "/images/community-women.jpg",
                  title: "Join the Women-Only Community",
                  desc: "Connect with a like-minded, helping, women-only community.",
                  cta: "Click here",
                },
              ].map((c, i) => (
                <article
                  key={c.title}
                  data-delay={i * 120}
                  className="reveal group relative overflow-hidden rounded-3xl shadow-lg"
                >
                  <Image
                    src={c.img}
                    alt={c.title}
                    width={600}
                    height={400}
                    className="h-80 w-full object-cover transition-transform duration-[600ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-9 text-white">
                    <h3 className="text-2xl font-bold">{c.title}</h3>
                    <p className="mt-2 text-[17px] text-white/85">{c.desc}</p>
                    <a
                      href="#contact"
                      className="mt-4 inline-flex items-center gap-2 text-lg font-semibold text-white transition-all group-hover:gap-3"
                    >
                      {c.cta} <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== LEARNING HUB / BLOG ===================== */}
        <section id="learning" className="py-24">
          <div className="container-x">
            <div className="reveal flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Learning Hub</span>
                <h2 className="section-title mt-5">Read our posts</h2>
              </div>
              <a href="#contact" className="btn-outline">
                View all
              </a>
            </div>
            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {BLOG.map((b, i) => (
                <article
                  key={b.title}
                  data-delay={i * 120}
                  className="card reveal group overflow-hidden !p-0"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={b.img}
                      alt={b.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[600ms] group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8">
                    <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent">
                      {b.tag}
                    </span>
                    <h3 className="mt-3 text-2xl font-bold leading-snug text-ink transition-colors group-hover:text-accent-dark">
                      {b.title}
                    </h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-ink/65">
                      {b.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== PARTNERS ===================== */}
        <section className="border-y border-black/5 bg-white py-14">
          <div className="container-x">
            <p className="text-center text-[15px] font-bold uppercase tracking-[0.2em] text-ink/40">
              Trusted by our partners &amp; collaborators
            </p>
            <div className="mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="marquee-track flex w-max items-center gap-16">
                {[...LOGO_COUNT, ...LOGO_COUNT].map((n, i) => (
                  <Image
                    key={`${n}-${i}`}
                    src={`/images/logos/logo-${n}.png`}
                    alt={`Partner ${n}`}
                    width={150}
                    height={48}
                    className="h-12 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================== NEWSLETTER + CONTACT ===================== */}
        <section id="contact" className="bg-ink py-24 text-white">
          <div className="container-x grid gap-14 lg:grid-cols-2">
            {/* Contact info */}
            <div className="reveal">
              <span className="eyebrow bg-white/10 text-accent">Contact Us</span>
              <h2 className="section-title mt-5 text-white">
                Train with the best — let&apos;s talk
              </h2>
              <p className="mt-5 text-xl text-white/70">
                Bridging the gap between industry and equipped resources in
                Applied AI. Reach out to start your journey.
              </p>

              <ul className="mt-10 space-y-6">
                <li className="flex items-start gap-4">
                  <span className="contact-ico">
                    <PinIcon />
                  </span>
                  <div>
                    <p className="text-lg font-semibold">Address</p>
                    <p className="text-white/70">
                      Manzoor Plaza, Blue Area, Islamabad, Pakistan
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="contact-ico">
                    <MailIcon />
                  </span>
                  <div>
                    <p className="text-lg font-semibold">Email</p>
                    <a
                      href="mailto:info@loop.org.pk"
                      className="text-white/70 hover:text-accent"
                    >
                      info@loop.org.pk
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="contact-ico">
                    <PhoneIcon />
                  </span>
                  <div>
                    <p className="text-lg font-semibold">Phone</p>
                    <a
                      href="tel:+923314353994"
                      className="text-white/70 hover:text-accent"
                    >
                      +92 331 4353994
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="contact-ico">
                    <ClockIcon />
                  </span>
                  <div>
                    <p className="text-lg font-semibold">Hours</p>
                    <p className="text-white/70">Mon–Fri, 9:00 AM – 5:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Newsletter form */}
            <div className="reveal rounded-3xl border border-white/10 bg-white/[0.04] p-8 lg:p-10" data-delay="120">
              <h3 className="text-3xl font-bold">Stay tuned</h3>
              <p className="mt-3 text-lg text-white/70">
                Subscribe to our newsletter to hear the latest news.
              </p>
              <form
                className="mt-8 space-y-5"
                action="https://formsubmit.co/info@loop.org.pk"
                method="POST"
              >
                <div>
                  <label className="mb-2 block text-[15px] font-medium text-white/80">
                    First Name
                  </label>
                  <input
                    name="first_name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="field"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-[15px] font-medium text-white/80">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="field"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Subscribe
                </button>
                <p className="text-center text-sm text-white/50">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-[#04140f] py-14 text-white/70">
        <div className="container-x">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/logo.png"
                  alt="LOOP logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
                <span className="text-2xl font-extrabold text-white">LOOP</span>
              </div>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed">
                Bridging the gap between industry and equipped resources in
                Applied AI — a pioneer in equipping resources with hands-on
                training and industry-ready projects.
              </p>
              <div className="mt-5 flex gap-3">
                <a
                  href="https://www.facebook.com/loop.organization"
                  aria-label="Facebook"
                  className="social"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FbIcon />
                </a>
                <a
                  href="https://www.linkedin.com/company/loop-leadership-&-object-oriented-programs"
                  aria-label="LinkedIn"
                  className="social"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InIcon />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white">Quick Links</h4>
              <ul className="mt-5 space-y-3 text-[15px]">
                <li><a href="#about" className="hover:text-accent">About Us</a></li>
                <li><a href="#programs" className="hover:text-accent">Programs</a></li>
                <li><a href="#lab" className="hover:text-accent">AI Innovation Lab</a></li>
                <li><a href="#learning" className="hover:text-accent">Learning Hub</a></li>
                <li><a href="#contact" className="hover:text-accent">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white">Get in Touch</h4>
              <ul className="mt-5 space-y-3 text-[15px]">
                <li>Manzoor Plaza, Blue Area, Islamabad</li>
                <li>
                  <a href="mailto:info@loop.org.pk" className="hover:text-accent">
                    info@loop.org.pk
                  </a>
                </li>
                <li>
                  <a href="tel:+923314353994" className="hover:text-accent">
                    +92 331 4353994
                  </a>
                </li>
                <li>Mon–Fri, 9:00 AM – 5:00 PM</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm">
            LOOP © {new Date().getFullYear()} — All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

/* ----------------------------- Icons ----------------------------- */

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0 text-accent">
      <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
      <path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function QuoteIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-accent">
      <path d="M9.5 7C6.5 7 4 9.5 4 12.5V17h5v-4H6.8c0-1.7 1.2-3 2.7-3V7Zm9 0C15.5 7 13 9.5 13 12.5V17h5v-4h-2.2c0-1.7 1.2-3 2.7-3V7Z" />
    </svg>
  );
}
function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
function FbIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1Z" />
    </svg>
  );
}
function InIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.5 8A1.5 1.5 0 1 0 6.5 5a1.5 1.5 0 0 0 0 3ZM5 10h3v9H5v-9Zm5 0h2.8v1.3h.04c.4-.75 1.4-1.5 2.86-1.5 3 0 3.3 2 3.3 4.5V19h-3v-4c0-1-.02-2.3-1.4-2.3-1.4 0-1.6 1.1-1.6 2.2V19h-3v-9Z" />
    </svg>
  );
}
