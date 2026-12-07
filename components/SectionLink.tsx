"use client";

import type { ReactNode } from "react";
import type { SectionId } from "@/lib/data";
import { useNav } from "./NavContext";

type Props = {
  to: SectionId;
  className?: string;
  children: ReactNode;
};

/** In-page link that switches the visible section (same behaviour as the original site). */
export default function SectionLink({ to, className, children }: Props) {
  const { go } = useNav();

  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        go(to);
      }}
    >
      {children}
    </a>
  );
}
