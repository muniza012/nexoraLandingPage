import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import useReveal from "../components/useReveal";
import { ServiceGrid } from "../components/Cards";
import { stats, posts } from "../data";

export default function Home() {
  const root = useRef(null);
  useReveal(root);
  useLayoutEffect(() => {
    const c = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-line", { yPercent: 110, duration: 1.1, stagger: 0.15 })
        .from(".hero-sub", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(
          ".hero-btn",
          { y: 30, opacity: 0, duration: 0.8, stagger: 0.1 },
          "-=0.5",
        );
      gsap.to(".marquee", {
        xPercent: -50,
        duration: 25,
        ease: "none",
        repeat: -1,
      });
      gsap.to(".blob", {
        y: -30,
        x: 20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.8,
      });
    }, root);
    return () => c.revert();
  }, []);
  return (
    <div ref={root}>
      <section className="relative overflow-hidden bg-ink bg-[radial-gradient(ellipse_at_top_left,#14484b_0%,#011a1d_40%,#001215_75%)] pt-36 text-white">
        <div className="blob absolute -right-24 top-24 h-96 w-96 rounded-full bg-brand/25 blur-3xl" />
        <div className="blob absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-teal2/50 blur-3xl" />
        <div className="container-x relative pb-24 text-center sm:pb-32">
          <span className="hero-sub eyebrow !text-white">
            ◆ Recognized for excellence
          </span>
          <h1 className="mx-auto max-w-4xl font-display text-4xl font-semibold leading-[1.15] sm:text-6xl lg:text-7xl">
            <span className="block overflow-hidden">
              <span className="hero-line block">Prestige Corporate</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block">Business Solutions</span>
            </span>
          </h1>
          <div className="hero-btn mt-10 flex justify-center">
            <Link
              to="/services"
              className="group inline-flex items-center gap-4 rounded-full bg-brand py-2 pl-7 pr-2 font-display text-sm font-semibold transition hover:bg-teal2"
            >
              Explore Services
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-deep transition group-hover:rotate-45">
                ↗
              </span>
            </Link>
          </div>
        </div>
        <div className="overflow-hidden bg-brand py-5">
          <div className="marquee flex w-max gap-12 whitespace-nowrap font-display text-base font-semibold sm:text-lg">
            {[0, 1].map((k) =>
              [
                "Innovation And Future",
                "Success And Impact",
                "Founders And Vision",
                "Growth And Trust",
              ].map((t) => (
                <span key={k + t} className="flex items-center gap-12">
                  ◆ {t}
                </span>
              )),
            )}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left" className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-ink to-teal2">
              <div
                data-parallax
                className="h-[120%] w-full bg-[radial-gradient(circle_at_30%_30%,rgba(30,138,138,.7),transparent_50%)]"
              />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-brand p-6 text-white shadow-xl sm:right-8">
              <div className="font-display text-4xl font-bold">25+</div>
              <div className="text-sm">Years of experience</div>
            </div>
          </div>
          <div data-reveal="right">
            <span className="eyebrow">About Us</span>
            <h2 className="h2">
              Driving success through innovation and insight
            </h2>
            <p className="mt-5 text-slate-600">
              Our multidisciplinary team blends deep industry knowledge with
              modern tools to deliver measurable results for every client.
            </p>
            <ul className="mt-6 space-y-3 text-sm font-medium">
              {[
                "Proven, results-first methodology",
                "Dedicated expert consultants",
                "Transparent reporting and support",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="text-brand">✔</span>
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn mt-8">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x">
          <div data-reveal className="mx-auto mb-14 max-w-2xl text-center">
            <span className="eyebrow">What We Do</span>
            <h2 className="h2">Services built for growth</h2>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div
          data-stagger
          className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.l}>
              <div className="font-display text-4xl font-bold text-brand sm:text-5xl">
                <span data-count={s.n}>0</span>
                {s.s}
              </div>
              <div className="mt-2 text-sm text-white/70">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-deep py-20 text-white lg:py-28">
        <div className="container-x">
          <div data-reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="h2">
              Flexibility, trust and a great client experience
            </h2>
          </div>
          <div data-stagger className="grid gap-6 md:grid-cols-3">
            {[
              [
                "🎧",
                "Friendly support",
                "Our goal is client satisfaction. For any query, our team is always one message away.",
              ],
              [
                "🔄",
                "Lifetime updates",
                "Stay ahead with continuous improvements, new tools and regular strategy reviews.",
              ],
              [
                "🎨",
                "Flexible solutions",
                "Tailored plans that adapt to your brand, your goals and your budget.",
              ],
            ].map(([i, t, d]) => (
              <div
                key={t}
                className="rounded-2xl border border-white/10 bg-ink p-8 transition hover:border-brand hover:-translate-y-1"
              >
                <div className="mb-5 text-3xl">{i}</div>
                <h3 className="font-display text-xl font-semibold">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div data-reveal className="mb-12">
            <span className="eyebrow">Latest News</span>
            <h2 className="h2">Insights & articles</h2>
          </div>
          <div data-stagger className="grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <article
                key={p.t}
                className="group overflow-hidden rounded-2xl border border-slate-200 transition hover:shadow-xl"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={p.img}
                    alt="Description"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs text-brand">{p.d}</div>
                  <h3 className="mt-2 font-display text-lg font-semibold group-hover:text-brand">
                    {p.t}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div data-reveal className="container-x">
          <div className="rounded-3xl bg-brand px-6 py-14 text-center text-white sm:px-12">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Ready to take your business further?
            </h2>
            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-full bg-white px-8 py-3.5 font-display text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
            >
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
