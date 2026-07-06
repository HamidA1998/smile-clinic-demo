import Image from "next/image";
import Link from "next/link";

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  imageAlt: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
}) {
  return (
    <section className="hero page-hero">
      <div className="hero-copy reveal">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{copy}</p>
        <div className="hero-actions">
          {primaryCta ? (
            <Link className="button" href={primaryCta.href}>
              {primaryCta.label}
            </Link>
          ) : null}
          {secondaryCta ? (
            <Link className="button button-secondary" href={secondaryCta.href}>
              {secondaryCta.label}
            </Link>
          ) : null}
        </div>
      </div>

      <div className="hero-visual reveal">
        <figure className="hero-poster">
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1080px) 100vw, 50vw" />
        </figure>
      </div>
    </section>
  );
}
