"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import Section from "@/components/ui/Section";
import { testimonials, Testimonial, TestimonialTint } from "@/static/content";

const SPEED = 40; // px per second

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

const Card = ({ testimonial }: { testimonial: Testimonial }) => (
  <figure className="mr-6 flex h-full w-80 shrink-0 flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-soft">
    <blockquote className="flex-1 text-sm leading-relaxed text-zinc-600">
      &ldquo;{testimonial.quote}&rdquo;
    </blockquote>
    <figcaption className="mt-6 flex items-center gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${tintClasses[testimonial.tint]}`}
      >
        {initials(testimonial.name)}
      </span>
      <span>
        {testimonial.link ? (
          <a
            href={testimonial.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm font-semibold text-ink hover:underline"
          >
            {testimonial.name}
          </a>
        ) : (
          <span className="block text-sm font-semibold text-ink">
            {testimonial.name}
          </span>
        )}
        <span className="block text-xs text-zinc-500">{testimonial.role}</span>
      </span>
    </figcaption>
  </figure>
);

const Testimonials = () => {
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (paused || reduce) return;
    const track = trackRef.current;
    if (!track) return;
    const half = track.scrollWidth / 2; // width of one copy of the list
    if (half <= 0) return;
    let next = x.get() - (SPEED * delta) / 1000;
    if (next <= -half) next += half; // seamless wrap
    x.set(next);
  });

  // Duplicated list so the loop is seamless; the copy is hidden from a11y.
  const items = [...testimonials, ...testimonials];

  return (
    <Section id="testimonials" heading="Testimonials">
      <div
        className="relative z-10 overflow-hidden py-6"
        style={{
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
          marginRight: "calc(50% - 50vw)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <motion.div
          ref={trackRef}
          className="flex w-max items-stretch"
          style={{ x }}
        >
          {items.map((testimonial, index) => (
            <div
              key={`${testimonial.name}-${testimonial.role}-${index}`}
              className="flex"
              aria-hidden={index >= testimonials.length}
            >
              <Card testimonial={testimonial} />
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};

export default Testimonials;
