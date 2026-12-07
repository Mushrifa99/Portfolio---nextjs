"use client";

import { useEffect } from "react";

type Props = {
  src: string | null;
  onClose: () => void;
};

export default function Lightbox({ src, onClose }: Props) {
  const isOpen = Boolean(src);

  /* Lock page scroll while open + close on Escape */
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`lightbox${isOpen ? " active" : ""}`}
      aria-hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button className="lightbox-close" type="button" aria-label="Close image" onClick={onClose}>
        <i className="fas fa-xmark"></i>
      </button>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt="Project preview" />}
    </div>
  );
}
