import React from "react";
import ServiceBox from "../../../components/ServiceBox";
import { servicesData } from "../../../constant/sampleData";

const Service = () => {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="service" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
            Services
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How I Can Help Your Team
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            From responsive frontends to complete full-stack web applications,
            I focus on clean engineering, performance, and reliability.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {servicesData.map((service) => (
            <ServiceBox
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.description}
              highlights={service.highlights}
              onContact={scrollToContact}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
