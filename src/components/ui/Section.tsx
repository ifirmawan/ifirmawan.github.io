import React from "react";
import FadeIn from "./FadeIn";

interface SectionProps {
  id?: string;
  heading?: string;
  lead?: string;
  className?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({
  id,
  heading,
  lead,
  className = "",
  children,
}) => {
  return (
    <FadeIn className={className}>
      <section id={id} className="py-16 md:py-20">
        {heading && (
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
              {heading}
            </h2>
            {lead && (
              <p className="mt-3 leading-relaxed text-zinc-600">{lead}</p>
            )}
          </div>
        )}
        {children}
      </section>
    </FadeIn>
  );
};

export default Section;
