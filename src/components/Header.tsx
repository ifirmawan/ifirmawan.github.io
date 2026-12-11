"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SocialLink from "@/components/SocialLink";
import { socialItems, profile } from "@/static/config";

const Header = () => {
  return (
    <header className="pointer-events-none sticky top-4 z-50 px-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="pointer-events-auto mx-auto flex w-full max-w-lg items-center justify-between gap-4 rounded-full border border-zinc-200/80 bg-white/85 px-5 py-2.5 shadow-soft backdrop-blur-md"
      >
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-ink transition-colors hover:text-zinc-500"
        >
          Iwan Firmawan
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-3.5 sm:flex">
            {socialItems.map((item) => (
              <SocialLink
                key={item.text}
                url={item.url}
                text={item.text}
                icon={item.icon}
              />
            ))}
          </div>
          <a
            href={profile.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-700"
          >
            Book a Call
          </a>
        </div>
      </motion.nav>
    </header>
  );
};

export default Header;
