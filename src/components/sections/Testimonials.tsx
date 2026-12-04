import React from "react";
import Section from "@/components/ui/Section";
import { testimonials, TestimonialTint } from "@/static/content";

const tintClasses: Record<TestimonialTint, string> = {
  amber: "bg-amber-100 text-amber-700",
  sky: "bg-sky-100 text-sky-700",
  rose: "bg-rose-100 text-rose-700",
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

const Testimonials = () => {
  return (
    <Section id="testimonials" heading="Testimonials">
      <div className="grid gap-6 sm:grid-cols-2">
        {testimonials.map((testimonial) => (
          <figure
            key={`${testimonial.name}-${testimonial.role}`}
            className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-soft"
          >
            <blockquote className="flex-1 text-sm leading-relaxed text-zinc-600">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${tintClasses[testimonial.tint]}`}
              >
                {initials(testimonial.name)}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">
                  {testimonial.name}
                </span>
                <span className="block text-xs text-zinc-500">
                  {testimonial.role}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;
