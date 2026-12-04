import React from "react";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import SocialLink from "@/components/SocialLink";
import { socialItems, profile } from "@/static/config";
import { footerCredit } from "@/static/content";

const Footer = () => {
  return (
    <FadeIn>
      <footer className="border-t border-zinc-200/70 py-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex gap-4">
            {socialItems.map((item, ix) => (
              <SocialLink
                key={ix}
                url={item.url}
                text={item.text}
                icon={item.icon}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-1 text-xs text-zinc-500">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span aria-hidden>·</span>
            <Link
              href="/blog"
              className="font-semibold text-zinc-600 hover:text-ink"
            >
              Blog
            </Link>
            <span aria-hidden>·</span>
            <span>
              inspired by{" "}
              <a
                href={footerCredit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-600 hover:text-ink"
              >
                {footerCredit.label}
              </a>
            </span>
          </div>
        </div>
      </footer>
    </FadeIn>
  );
};

export default Footer;
