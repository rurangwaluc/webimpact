"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import "./wil-navigation.css";

const solutions = [
  { label: "SaaS development", href: "/services/saas-development" },
  { label: "Business systems", href: "/services/business-systems" },
  { label: "Websites & e-commerce", href: "/services/web-development" },
  { label: "Automation & AI", href: "/services/ai-automation" },
  { label: "Custom software", href: "/services/software-development" },
];

const industries = [
  { label: "Retail & wholesale", href: "/industries/retail-wholesale" },
  { label: "Distribution", href: "/industries/distribution" },
  { label: "Professional services", href: "/industries/professional-services" },
  { label: "Media & publishing", href: "/industries/media-publishing" },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mobile, setMobile] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 900px)");

    const update = () => {
      setIsMobileViewport(query.matches);
      setMobile(false);
      setDropdown(null);
    };

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isMobileViewport && !mobile) {
      navRef.current?.setAttribute("inert", "");
    } else {
      navRef.current?.removeAttribute("inert");
    }
  }, [isMobileViewport, mobile]);
  const [dropdown, setDropdown] = useState<string | null>(null);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (menuButtonRef.current?.getAttribute("aria-expanded") === "true") {
          menuButtonRef.current.focus();
        }
        setMobile(false);
        setDropdown(null);
      }
    };

    window.addEventListener("keydown", close);

    return () => window.removeEventListener("keydown", close);
  }, []);

  const closeMenu = () => {
    setMobile(false);
    setDropdown(null);
  };

  if (pathname.startsWith("/admin")) return null;

  const themeButton = (
    <button
      type="button"
      className="wil-theme-toggle"
      aria-label="Switch color theme"
      onClick={() =>
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
      }
    >
      <svg
        className="wil-moon"
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      >
        <path d="M20 15a8.5 8.5 0 0 1-11-11 9 9 0 1 0 11 11Z" />
      </svg>

      <svg
        className="wil-sun"
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </svg>
    </button>
  );

  return (
    <MotionConfig reducedMotion="user">
    <header className="wil-header">
      <div className="wil-nav-container">
        <Link
          href="/"
          className="wil-brand"
          onClick={closeMenu}
          aria-label="WebImpact Lab home"
        >
          <Image
            src="/brand/logo-light.svg"
            alt="WebImpact Lab"
            width={234}
            height={54}
            className="wil-logo-light"
            priority
          />
          <Image
            src="/brand/logo-dark.svg"
            alt="WebImpact Lab"
            width={234}
            height={54}
            className="wil-logo-dark"
            priority
          />
        </Link>

        <nav
          ref={navRef}
          id="wil-main-navigation"
          aria-hidden={isMobileViewport && !mobile ? true : undefined}
          aria-label="Main navigation"
          className={"wil-nav" + (mobile ? " wil-nav-open" : "")}
        >
          {[
            { label: "Solutions", items: solutions },
            { label: "Industries", items: industries },
          ].map((group) => (
            <div className="wil-nav-group" key={group.label}>
              <button
                type="button"
                aria-expanded={dropdown === group.label}
                aria-controls={"wil-dropdown-" + group.label.toLowerCase()}
                className={
                  "wil-nav-link" +
                  (
                    group.items.some(item =>
                      pathname === item.href ||
                      pathname.startsWith(item.href + "/")
                    ) ||
                    (group.label === "Solutions" && pathname === "/services") ||
                    (group.label === "Industries" && pathname === "/industries")
                      ? " wil-nav-active"
                      : ""
                  )
                }
                onClick={() =>
                  setDropdown(
                    dropdown === group.label ? null : group.label
                  )
                }
              >
                {group.label}
                <span className="wil-chevron" aria-hidden="true" />
              </button>

              <AnimatePresence initial={false}>
              {dropdown === group.label && (
                <motion.div
                  id={"wil-dropdown-" + group.label.toLowerCase()}
                  className="wil-nav-dropdown wil-animated-dropdown"
                  initial={{ opacity: 0, height: 0, y: -4 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="wil-dropdown-inner">
                  {group.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                  </div>
                </motion.div>
              )}
              </AnimatePresence>
            </div>
          ))}

          <Link
            href="/work"
            onClick={closeMenu}
            aria-current={
              pathname === "/work" || pathname.startsWith("/work/")
                ? "page"
                : undefined
            }
          >Our Work</Link>
          <Link
            href="/about"
            onClick={closeMenu}
            aria-current={
              pathname === "/about" || pathname.startsWith("/about/")
                ? "page"
                : undefined
            }
          >About</Link>
          <Link
            href="/contact"
            onClick={closeMenu}
            aria-current={
              pathname === "/contact" || pathname.startsWith("/contact/")
                ? "page"
                : undefined
            }
          >Contact</Link>

          <Link
            href="/contact"
            className="wil-mobile-contact"
            onClick={closeMenu}
          >
            Let&apos;s talk
          </Link>
        </nav>

        <div className="wil-nav-actions">
          {themeButton}

          <Link href="/contact" className="wil-header-cta">
            Let&apos;s talk
          </Link>

          <button
            type="button"
            ref={menuButtonRef}
            className="wil-menu-toggle"
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-controls="wil-main-navigation"
            aria-expanded={mobile}
            onClick={() => {
              if (mobile) closeMenu();
              else setMobile(true);
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <motion.line
                x1="4" y1="6" x2="20" y2="6"
                animate={{
                  rotate: mobile ? 45 : 0,
                  y: mobile ? 6 : 0,
                }}
                style={{ transformOrigin: "12px 6px" }}
                transition={{ duration: 0.24 }}
              />
              <motion.line
                x1="4" y1="12" x2="20" y2="12"
                animate={{ opacity: mobile ? 0 : 1 }}
                transition={{ duration: 0.15 }}
              />
              <motion.line
                x1="4" y1="18" x2="20" y2="18"
                animate={{
                  rotate: mobile ? -45 : 0,
                  y: mobile ? -6 : 0,
                }}
                style={{ transformOrigin: "12px 18px" }}
                transition={{ duration: 0.24 }}
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
    </MotionConfig>
  );
}
