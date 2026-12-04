import React from "react";
import Icons from "./Icons";
import { IconKey } from "@/static/config";

const SocialLink: React.FC<{
  url: string;
  text: string;
  icon: IconKey;
}> = ({ url, text, icon }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-zinc-400 transition-colors hover:text-zinc-600"
    >
      <span className="sr-only">{text}</span>
      <Icons name={icon} />
    </a>
  );
};

export default SocialLink;
