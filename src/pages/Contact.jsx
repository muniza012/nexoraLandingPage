import { useRef, useState } from "react";
import PageHero from "../components/PageHero";
import useReveal from "../components/useReveal";

export default function Contact() {
  const root = useRef(null);
  const [sent, setSent] = useState(false);
  useReveal(root);
  const field = "w-full rounded-xl border border-slate-200 bg-mist px-4 py-3.5 text-sm outline-none transition focus:border-brand focus:bg-white";
  return (
    <div ref={root}>
      <PageHero title="Contact Us" />
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div data-reveal="left" className="space-y-6 lg:col-span-2">
            <span className="eyebrow">Get In Touch</span><h2 className="h2">Let’s talk about your goals</h2>
            {[["📍", "123 Business Avenue, Karachi"], ["✉️", "hello@nexora.com"], ["📞", "+92 300 0000000"]].map(([i, t]) => (
              <div key={t} className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10">{i}</span><span className="text-sm">{t}</span></div>
            ))}
          </div>
          <form data-reveal="right" onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 rounded-3xl border border-slate-200 p-6 shadow-sm sm:grid-cols-2 sm:p-10 lg:col-span-3">
            <input required className={field} placeholder="Your name" />
            <input required type="email" className={field} placeholder="Email address" />
            <input className={`${field} sm:col-span-2`} placeholder="Subject" />
            <textarea required rows="5" className={`${field} sm:col-span-2`} placeholder="Your message" />
            <button className="btn justify-center sm:col-span-2">{sent ? "Message sent ✔" : "Send Message"}</button>
          </form>
        </div>
      </section>
    </div>
  );
}
