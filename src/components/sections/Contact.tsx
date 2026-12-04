import React from "react";
import Section from "@/components/ui/Section";
import { profile } from "@/static/config";

const Contact = () => {
  return (
    <Section
      id="contact"
      heading="Get in touch"
      lead="I'm always interested in exploring new opportunities, collaborating, or exchanging ideas with like-minded individuals. Feel free to book a call or email me if you'd like to discuss a potential project."
    >
      <div className="flex flex-wrap gap-4">
        <a
          href={profile.calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
        >
          Book a Call
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-zinc-400"
        >
          Email Me
        </a>
      </div>
    </Section>
  );
};

export default Contact;
