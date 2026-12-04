import React from "react";
import Section from "@/components/ui/Section";
import { experience } from "@/static/content";

const Experience = () => {
  return (
    <Section id="experience" heading="Work Experience">
      <div className="space-y-6">
        {experience.map((entry) => (
          <div
            key={`${entry.company}-${entry.period}`}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-soft"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold text-ink">{entry.role}</h3>
              <span className="text-sm text-zinc-500">{entry.period}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-zinc-500">
              {entry.company}
            </p>
            {entry.summary && (
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {entry.summary}
              </p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
