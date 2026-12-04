import React from "react";
import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { profile } from "@/static/config";

const Hero = () => {
  return (
    <FadeIn>
      <section className="pt-16 pb-4 md:pt-24">
        <Image
          src="/images/avatar.jpg"
          alt={profile.name}
          width={96}
          height={96}
          priority
          className="h-24 w-24 rounded-2xl object-cover ring-1 ring-zinc-200"
        />
        <h1 className="mt-8 text-4xl md:text-5xl font-bold tracking-tight text-ink text-balance">
          Hey, I&apos;m {profile.name}.<br />
          Full-stack Web Developer
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
          {profile.subtitle} — based in Purbalingga, Indonesia 🇮🇩.
        </p>
      </section>
    </FadeIn>
  );
};

export default Hero;
