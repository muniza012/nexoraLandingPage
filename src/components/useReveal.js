import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// Reliable scroll reveals: IntersectionObserver triggers GSAP tweens (content is never stuck hidden).
export default function useReveal(ref) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = [];
    const prep = (el, vars, run) => { if (!reduce) gsap.set(el, vars); targets.push({ el, run }); };
    const show = (el, extra = {}) => gsap.to(el, { opacity: 1, x: 0, y: 0, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", ...extra });

    root.querySelectorAll("[data-reveal]").forEach((el) => {
      const d = el.dataset.reveal;
      prep(el, { opacity: 0, x: d === "left" ? -60 : d === "right" ? 60 : 0, y: d ? 0 : 50 }, () => show(el));
    });
    root.querySelectorAll("[data-stagger]").forEach((wrap) => {
      const kids = [...wrap.children];
      prep(kids, { opacity: 0, y: 40 }, () => show(kids, { stagger: 0.12 }));
      targets[targets.length - 1].el = wrap;
    });
    root.querySelectorAll("[data-count]").forEach((el) => {
      const end = +el.dataset.count, o = { v: 0 };
      targets.push({ el, run: () => gsap.to(o, { v: end, duration: 2, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)) }) });
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = targets.find((x) => x.el === e.target);
        io.unobserve(e.target);
        t && t.run();
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    targets.forEach((t) => io.observe(t.el));

    const ctx = gsap.context(() => {
      root.querySelectorAll("[data-parallax]").forEach((el) =>
        gsap.to(el, { yPercent: -15, ease: "none", scrollTrigger: { trigger: el, scrub: true } }));
    }, root);

    return () => {
      io.disconnect();
      ctx.revert();
      targets.forEach((t) => gsap.killTweensOf(t.el));
      targets.forEach((t) => gsap.set(t.el.length ? t.el : t.el, { clearProps: "all" }));
    };
  }, [ref]);
}
