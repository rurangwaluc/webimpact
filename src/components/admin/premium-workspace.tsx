"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  LayoutDashboard,
  LogOut,
  Search,
  MessageSquare,
  Menu,
  Moon,
  Settings,
  Sun,
  X,
} from "lucide-react";

interface WorkspaceProps {
  children: ReactNode;
  email: string;
  role: "owner" | "editor";
}

export default function PremiumWorkspace({
  children,
  email,
  role,
}: WorkspaceProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("wil-cms-theme");

    const preferred =
      stored === "dark" ||
      (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);

    setDark(preferred);
    document.documentElement.classList.toggle("dark", preferred);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigation = [
    {
      label: "Overview",
      href: "/admin/content",
      icon: LayoutDashboard,
    },
    {
      label: "Projects",
      href: "/admin/work",
      icon: BriefcaseBusiness,
    },
    {
      label: "Articles",
      href: "/admin/blog",
      icon: FileText,
    },
    ...(role === "owner"
      ? [{
          label: "Administration",
          href: "/admin",
          icon: Settings,
        }, {
          label: "SEO pages",
          href: "/admin/seo-pages",
          icon: Search,
        }, {
          label: "Comments",
          href: "/admin/blog/comments",
          icon: MessageSquare,
        }]
      : []),
  ];

  function isActive(href: string) {
    if (href === "/admin") {
      return pathname === href;
    }

    if (href === "/admin/blog" && pathname.startsWith("/admin/blog/comments")) {
      return false;
    }

    return pathname === href || pathname.startsWith(href + "/");
  }

  function changeTheme() {
    setDark(previous => {
      const next = !previous;

      localStorage.setItem(
        "wil-cms-theme",
        next ? "dark" : "light"
      );

      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  }

  return (
    <div className={`wil-cms-shell wil-admin-workspace ${dark ? "dark wil-cms-dark" : "wil-cms-light"}`}>
      <header className="wil-cms-topbar">
        <div className="wil-cms-topbar-start">
          <button
            type="button"
            className="wil-cms-icon-button wil-cms-menu-button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="wil-cms-sidebar"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <Link href="/admin/content" className="wil-cms-brand">
            <img
              src="/brand/symbol-orange.png"
              width={32}
              height={32}
              alt=""
            />
            <span>WebImpact Lab</span>
          </Link>
        </div>

        <div className="wil-cms-topbar-actions">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="wil-cms-view-site" aria-label="View website"
          >
            <span>View website</span>
            <ArrowUpRight size={15} />
          </Link>

          <button
            type="button"
            className="wil-cms-icon-button"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={changeTheme}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <span
            className="wil-cms-avatar"
            title={email}
            aria-label={`Signed in as ${email}`}
          >
            {email.charAt(0).toUpperCase()}
          </span>
        </div>
      </header>

      <div className="wil-cms-body">
        {mobileOpen && (
          <button
            type="button"
            className="wil-cms-backdrop"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
        )}

        <aside
          id="wil-cms-sidebar"
          className={`wil-cms-sidebar ${mobileOpen ? "is-open" : ""}`}
        >
          <div className="wil-cms-sidebar-content">
            <nav aria-label="Content management navigation">
              {navigation.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`wil-cms-nav-link ${
                    isActive(item.href) ? "is-active" : ""
                  }`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  <item.icon size={19} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="wil-cms-account-area">
          <form action="/api/admin/signout" method="post">
            <button type="submit" className="wil-cms-nav-link wil-cms-signout">
              <LogOut size={19} strokeWidth={1.8} />
              <span>Sign out</span>
            </button>
          </form>
          <div className="wil-cms-account">
            <span className="wil-cms-avatar">
              {email.charAt(0).toUpperCase()}
            </span>
            <div>
              <strong>{role === "owner" ? "Owner" : "Content editor"}</strong>
              <span title={email}>{email}</span>
            </div>
          </div>
          </div>
        </aside>

        <div className="wil-cms-main">
          {children}
        </div>
      </div>
    </div>
  );
}
