import { useRef } from "react";
import PageHero from "../components/PageHero";
import useReveal from "../components/useReveal";
import { team, stats } from "../data";

export default function About() {
  const root = useRef(null);
  useReveal(root);
  return (
    <div ref={root}>
      <PageHero title="About Us" />
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div data-reveal="left"><span className="eyebrow">Who We Are</span><h2 className="h2">A trusted partner for over two decades</h2></div>
          <div data-reveal="right" className="space-y-4 text-slate-600">
            <p>Founded on the belief that every business can thrive with the right guidance, we have helped hundreds of companies navigate change and seize opportunity.</p>
            <p>Our mission is simple: deliver clarity, craft smart strategy and execute with excellence.</p>
          </div>
        </div>
      </section>
      <section className="bg-ink py-16 text-white">
        <div data-stagger className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((s) => <div key={s.l}><div className="font-display text-4xl font-bold text-brand"><span data-count={s.n}>0</span>{s.s}</div><div className="mt-2 text-sm text-white/70">{s.l}</div></div>)}
        </div>
      </section>
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div data-reveal className="mb-12 text-center"><span className="eyebrow">Our Team</span><h2 className="h2">Meet the experts</h2></div>
          <div data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} className="group text-center">
                <div className="aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-slate-200 to-mist"><div className="flex h-full items-center justify-center font-display text-5xl text-slate-400 transition group-hover:scale-110">{m.name[0]}</div></div>
                <h3 className="mt-4 font-display text-lg font-semibold">{m.name}</h3><p className="text-sm text-brand">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
