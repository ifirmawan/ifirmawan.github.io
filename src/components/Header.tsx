"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Icons from "@/components/Icons";
import { socialItems, profile } from "@/static/config";

const Header = () => {
  const iconLink =
    "grid h-10 w-8 shrink-0 place-items-center rounded-lg text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-600 sm:w-10";

  return (
    <header className="pointer-events-none sticky top-4 z-50 px-2 pt-4 sm:px-4 sm:pt-6">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        aria-label="Main navigation"
        className="pointer-events-auto mx-auto flex w-fit max-w-full items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white/95 p-1.5 backdrop-blur-md sm:gap-3 sm:px-2.5 sm:py-2"
      >
        <Link
          href="/"
          aria-label="Home"
          className={iconLink}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d="m3 11 9-8 9 8M5 10v10h14V10M9 20v-6h6v6" />
          </svg>
        </Link>
        <div className="flex items-center gap-0.5 border-x border-zinc-200 px-1.5 sm:gap-2 sm:px-3">
            {socialItems.map((item) => (
              <a
                key={item.text}
                href={item.url}
                aria-label={item.text}
                target="_blank"
                rel="noopener noreferrer"
                className={iconLink}
              >
                <Icons name={item.icon} />
              </a>
            ))}
            <Link href="/blog/" aria-label="Blog" className={iconLink}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <path d="M6 3h9l3 3v15H6zM14 3v4h4M9 11h6M9 15h6" />
              </svg>
            </Link>
        </div>
          <a
            href={profile.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-xl bg-zinc-900 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-600 sm:px-5 sm:text-sm"
          >
            Book a Call
          </a>
      </motion.nav>
    </header>
  );
};

export default Header;
