"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./wil-footer.css";

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="wil-footer wil08d-responsive-footer">
      <div className="wil08d-footer-original">
        <div className="wil-footer-container">
        <div className="wil-footer-main">
          <div className="wil-footer-brand">
            <Link href="/" aria-label="WebImpact Lab home">
              <Image
                src="/brand/logo-dark.svg"
                alt="WebImpact Lab"
                width={234}
                height={54}
              />
            </Link>
            <p>Digital solutions for the way your business works.</p>
          </div>

          <div>
            <h2>Solutions</h2>
            <Link href="/services/business-systems">Business systems</Link>
            <Link href="/services/web-development">Websites & e-commerce</Link>
            <Link href="/services/ai-automation">Automation & AI</Link>
            <Link href="/services/software-development">Custom software</Link>
          </div>

          <div>
            <h2>Company</h2>
            <Link href="/work">Our work</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Insights</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div>
            <h2>Get in touch</h2>
            <p>Kigali, Rwanda</p>
            <Link href="/contact" className="wil-footer-contact">
              Request a consultation
            </Link>
          </div>
        </div>

        <div className="wil-footer-bottom">
          © {new Date().getFullYear()} WebImpact Lab.
        </div>
      </div>
      </div>

      <div className="wil08d-footer-mobile">
        <details>
          <summary>WebImpact Lab</summary>
          <div className="wil08d-footer-original-content">
            <div className="wil-footer-container">
        <div className="wil-footer-main">
          <div className="wil-footer-brand">
            <Link href="/" aria-label="WebImpact Lab home">
              <Image
                src="/brand/logo-dark.svg"
                alt="WebImpact Lab"
                width={234}
                height={54}
              />
            </Link>
            <p>Digital solutions for the way your business works.</p>
          </div>

          <div>
            <h2>Solutions</h2>
            <Link href="/services/business-systems">Business systems</Link>
            <Link href="/services/web-development">Websites & e-commerce</Link>
            <Link href="/services/ai-automation">Automation & AI</Link>
            <Link href="/services/software-development">Custom software</Link>
          </div>

          <div>
            <h2>Company</h2>
            <Link href="/work">Our work</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Insights</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div>
            <h2>Get in touch</h2>
            <p>Kigali, Rwanda</p>
            <Link href="/contact" className="wil-footer-contact">
              Request a consultation
            </Link>
          </div>
        </div>

        <div className="wil-footer-bottom">
          © {new Date().getFullYear()} WebImpact Lab.
        </div>
      </div>
          </div>
        </details>
      </div>
</footer>
  );
}
