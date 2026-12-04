import React from "react";
import Section from "@/components/ui/Section";
import { services } from "@/static/content";

const Services = () => {
  return (
    <Section
      id="services"
      heading="How Can I Help?"
      lead="Let's turn your vision into something amazing."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-soft"
          >
            <span aria-hidden className="text-2xl">
              {service.emoji}
            </span>
            <h3 className="mt-4 font-semibold text-ink">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Services;
