"use client";
import { useEffect, useRef, useState } from "react";
import { RollingText } from "./rolling-text";
import Link from "next/link";
import { Menu, X } from "lucide-react";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Works", "/work"],
  ["Blog", "/blog"],
  ["Get in touch", "/#contact"],
];
export function Navigation() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open) {
      dialog.current?.close();
      return;
    }
    dialog.current?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const media = matchMedia("(min-width:810px)");
    const resize = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", resize);
    return () => {
      document.body.style.overflow = old;
      media.removeEventListener("change", resize);
    };
  }, [open]);
  return (
    <>
      <header className="site-header">
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([label, href], i) => (
            <Link
              key={label}
              className={i === 4 ? "button button-dark" : ""}
              href={href}
            >
              <RollingText text={label} />
            </Link>
          ))}
        </nav>
        <button
          className="menu-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <Menu size={22} />
        </button>
      </header>
      <dialog
        ref={dialog}
        id="mobile-menu"
        className="mobile-menu"
        aria-label="Navigation menu"
        onClose={() => setOpen(false)}
      >
        <button
          className="menu-close"
          autoFocus
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          <X />
        </button>
        <nav>
          {links.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>
              <RollingText text={label} />
            </Link>
          ))}
        </nav>
      </dialog>
    </>
  );
}
