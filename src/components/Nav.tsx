"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { store } from "@/lib/content";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/story", label: "Story" },
  { href: "/visit", label: "Visit" },
  { href: "/journal", label: "Journal" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { count, open: openCart } = useCart();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label="Morrow & Co. — home">
          Morrow <span className="amp">&amp;</span> Co.
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              data-active={pathname.startsWith(l.href)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="header-right">
          <button type="button" className="slip-btn" onClick={openCart}>
            Slip
            <span className="slip-count" aria-hidden="true">
              {count}
            </span>
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="mobile-menu">
          <nav aria-label="Mobile">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="mobile-link">
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              className="mobile-link mobile-slip"
              onClick={() => {
                setOpen(false);
                openCart();
              }}
            >
              Slip{count > 0 ? ` (${count})` : ""}
            </button>
          </nav>
          <div className="mobile-foot">
            <p>{store.address.join(" · ")}</p>
            <p>Wed – Sun · 10 am – 5 pm</p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
