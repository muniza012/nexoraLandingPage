import { services } from "../data";
export function ServiceGrid() {
  return (
    <div data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <div key={s.title} className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-brand hover:shadow-xl">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-mist text-2xl transition group-hover:bg-brand/20">{s.icon}</div>
          <h3 className="font-display text-xl font-semibold">{s.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.text}</p>
        </div>
      ))}
    </div>
  );
}
