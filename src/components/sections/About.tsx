import React from "react";
import Section from "@/components/ui/Section";
import { about } from "@/static/content";

const About = () => {
  return (
    <Section id="about" heading="About">
      <div className="space-y-4">
        {about.paragraphs.map((paragraph, px) => (
          <p key={px} className="leading-relaxed text-zinc-600">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
};

export default About;
