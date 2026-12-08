import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-ink px-5 text-center text-white">
      <div className="font-display text-8xl font-bold text-brand">404</div>
      <p className="mt-4 text-white/70">This page could not be found.</p>
      <Link to="/" className="btn mt-8">Back Home</Link>
    </section>
  );
}
