"use client";

import { createContext, useContext } from "react";
import type { SectionId } from "@/lib/data";

type NavContextValue = {
  go: (id: SectionId) => void;
  openImage: (src: string) => void;
};

export const NavContext = createContext<NavContextValue>({
  go: () => {},
  openImage: () => {},
});

export const useNav = () => useContext(NavContext);
