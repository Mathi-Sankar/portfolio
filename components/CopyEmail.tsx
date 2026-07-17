"use client";
import { useState, ReactNode } from "react";
import { profile } from "@/lib/data";

interface Props {
  children: ReactNode;
  className?: string;
  successClassName?: string;
}

export function CopyEmail({ children, className = "", successClassName = "" }: Props) {
  const [copied, setCopied] = useState(false);

  const handle = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
    window.location.href = `mailto:${profile.email}`;
  };

  return (
    <a
      href={`mailto:${profile.email}`}
      onClick={handle}
      className={`${className} ${copied ? successClassName : ""}`}
    >
      {copied ? "Copied ✓" : children}
    </a>
  );
}
