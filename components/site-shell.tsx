import Image from "next/image";
import Link from "next/link";

import {AiChatAssistant} from "@/components/ai-chat-assistant";
import {clinic, navItems} from "@/lib/site-data";

export function SiteShell({
  children,
  cta = "Book consultation",
}: {
  children: React.ReactNode;
  cta?: string;
}) {
  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="page-shell">
        <header className="site-header">
          <Link className="brand brand-logo" href="/">
            <Image
              src={clinic.logoImage}
              alt={clinic.name}
              width={210}
              height={28}
              className="brand-logo-image"
            />
            <span className="brand-copy">
              <strong>{clinic.name}</strong>
              <span>{clinic.subtitle}</span>
            </span>
          </Link>

          <nav className="top-nav" aria-label="Primary">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className="button button-ghost" href="/booking">
            {cta}
          </Link>
        </header>

        {children}

        <footer className="site-footer">
          <div>
            <strong>{clinic.name}</strong>
            <p>{clinic.subtitle}</p>
          </div>
          <div>
            <strong>{clinic.address}</strong>
            <p>{clinic.phone}</p>
          </div>
          <div>
            <Link href="/booking">Book</Link>
            <Link href="/treatments">Treatments</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/fees-and-finance">Fees & Finance</Link>
          </div>
        </footer>
      </div>
      <AiChatAssistant />
    </>
  );
}
