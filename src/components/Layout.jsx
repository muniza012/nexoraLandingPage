import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import gsap from "gsap";
import { links } from "../data";

function Header() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const cls = ({ isActive }) => `font-display text-sm font-medium transition hover:text-brand ${isActive ? "text-brand" : ""}`;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${stuck || open ? "bg-white text-ink shadow-md py-3" : "text-white py-5"}`}>
      <div className="container-x flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-bold">Nex<span className="text-brand">ora</span></Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => <NavLink key={l.to} to={l.to} end className={cls}>{l.label}</NavLink>)}
        </nav>
        <Link to="/contact" className={`hidden rounded-full px-6 py-3 font-display text-sm font-semibold transition md:inline-flex ${stuck || open ? "bg-ink text-white hover:bg-brand" : "bg-white text-ink hover:bg-brand hover:text-white"}`}>Get a Quote</Link>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden">
          <span className={`h-0.5 w-6 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-current transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>
      <div className={`grid overflow-hidden transition-all duration-300 md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav className="container-x min-h-0 overflow-hidden">
          <div className="flex flex-col gap-4 py-5">
            {links.map((l) => <NavLink key={l.to} to={l.to} end className={cls}>{l.label}</NavLink>)}
          </div>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-bold text-white">Nex<span className="text-brand">ora</span></div>
          <p className="mt-4 text-sm leading-relaxed">We help ambitious companies grow with strategy, technology and people.</p>
        </div>
        <div>
          <h4 className="mb-4 font-display font-semibold text-white">Company</h4>
          <ul className="space-y-2 text-sm">{links.map((l) => <li key={l.to}><Link className="hover:text-brand" to={l.to}>{l.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-4 font-display font-semibold text-white">Contact</h4>
          <ul className="space-y-2 text-sm"><li>123 Business Avenue, Karachi</li><li>hello@nexora.com</li><li>+92 300 0000000</li></ul>
        </div>
        <div>
          <h4 className="mb-4 font-display font-semibold text-white">Newsletter</h4>
          <div className="flex overflow-hidden rounded-full bg-white/10">
            <input className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-white/40" placeholder="Your email" />
            <button className="bg-brand px-5 text-sm font-semibold text-white">Join</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} Nexora. All rights reserved.</div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const t = gsap.fromTo(main.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
    return () => t.kill();
  }, [pathname]);
  return (
    <>
      <Header />
      <main ref={main}><Outlet /></main>
      <Footer />
    </>
  );
}
