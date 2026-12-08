import { useRef } from "react";
import PageHero from "../components/PageHero";
import useReveal from "../components/useReveal";
import { ServiceGrid } from "../components/Cards";

export default function Services() {
  const root = useRef(null);
  useReveal(root);
  return (
    <div ref={root}>
      <PageHero title="Our Services" />
      <section className="py-20 lg:py-28"><div className="container-x"><ServiceGrid /></div></section>
    </div>
  );
}
