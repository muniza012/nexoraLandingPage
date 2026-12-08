import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

export default function PageHero({ title }) {
  const r = useRef(null);
  useLayoutEffect(() => {
    const c = gsap.context(() => gsap.from(".ph > *", { y: 40, opacity: 0, stagger: 0.15, duration: 0.9, ease: "power3.out" }), r);
    return () => c.revert();
  }, []);
  return (
    <section ref={r} className="bg-ink bg-[radial-gradient(circle_at_80%_20%,rgba(30,138,138,.45),transparent_45%)] pb-20 pt-40 text-white">
      <div className="ph container-x text-center">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-white/70"><Link to="/" className="hover:text-brand">Home</Link> / {title}</p>
      </div>
    </section>
  );
}
