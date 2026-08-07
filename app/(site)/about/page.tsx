import type { Metadata } from "next";
import Image from "next/image";
import { Handshake, Shield, Wrench } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { getPageContent } from "@/lib/content/page-content.server";
import { ABOUT_DEFAULT } from "@/lib/content/registry";

/** Value-card icons, applied by position over the editable text. */
const VALUE_ICONS = [Wrench, Shield, Handshake];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About HVACR Group",
  url: "https://hvacrgroup.com.au/about",
  description:
    "Learn about HVACR Group — Queensland's most trusted refrigeration and air conditioning holding company. Three specialist brands united since 1972.",
  mainEntity: {
    "@type": "Organization",
    name: "HVACR Group",
    foundingDate: "1972",
    url: "https://hvacrgroup.com.au",
    telephone: "+611300227600",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kelvin Grove",
      addressRegion: "QLD",
      postalCode: "4059",
      addressCountry: "AU",
    },
    areaServed: [
      { "@type": "State", name: "Queensland" },
      { "@type": "State", name: "New South Wales" },
    ],
    slogan: "Built on Experience. Focused on the Future.",
    knowsAbout: ["Refrigeration", "Air Conditioning", "HVAC", "Cold Storage"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const c = await getPageContent("/about", ABOUT_DEFAULT);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: "https://hvacrgroup.com.au/about" },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: "https://hvacrgroup.com.au/about",
    },
    twitter: {
      title: c.metaTitle,
      description: c.metaDescription,
    },
  };
}

export default async function AboutPage() {
  const c = await getPageContent("/about", ABOUT_DEFAULT);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative min-h-90 sm:min-h-100 md:h-[50vh] md:min-h-105 flex items-center overflow-hidden -mt-18 pt-22 pb-10 md:py-0">
        <Image
          src="/about-hero.webp"
          alt="Commercial HVAC rooftop installation"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="absolute inset-0 diagonal-texture" />
        <div className="container-main relative z-10">
          <h1 className="font-display font-extrabold text-primary-foreground text-[32px] sm:text-[40px] md:text-[56px] lg:text-[72px] leading-tight">
            {c.heroPrefix}
            <span className="relative inline-block">
              {c.heroAccent}
              <span className="absolute bottom-0 left-0 w-full h-1 bg-accent" />
            </span>
            {c.heroSuffix}
          </h1>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-main">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:flex md:flex-row md:items-center md:justify-between gap-6 sm:gap-8 md:gap-4">
              {c.milestones.map((m, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center text-center gap-1 sm:gap-2 md:flex-1 relative"
                >
                  <span className="stat-number text-[32px] sm:text-[40px] md:text-[56px] lg:text-[72px]">
                    {m.year}
                  </span>
                  <span className="text-muted-foreground font-body text-xs sm:text-sm">
                    {m.label}
                  </span>
                  {i < c.milestones.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 right-0 w-full h-px border-t border-dashed border-accent/40 -z-10 translate-x-1/2" />
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-surface-alt">
        <div className="container-main">
          <AnimatedSection className="max-w-200 mx-auto text-center">
            <blockquote className="font-display font-bold text-navy text-lg sm:text-xl md:text-2xl lg:text-[28px] leading-relaxed">
              &ldquo;{c.quote}&rdquo;
            </blockquote>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-navy diagonal-texture">
        <div className="container-main">
          <AnimatedSection className="text-center mb-8 sm:mb-12">
            <h2 className="font-display font-bold text-primary-foreground text-2xl sm:text-[28px] md:text-[36px] lg:text-[44px]">
              {c.valuesHeading}
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {c.values.map((v, i) => {
              const ValueIcon = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <AnimatedSection key={v.title} delay={i * 0.1}>
                  <div className="card-elevated text-center">
                    <ValueIcon className="w-10 h-10 text-accent mx-auto mb-4" />
                    <h3 className="font-display font-bold text-charcoal text-lg mb-2">
                      {v.title}
                    </h3>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-card">
        <div className="container-main">
          <AnimatedSection className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-8 md:gap-16 text-muted-foreground font-body text-xs sm:text-sm font-medium text-center">
            {c.credentials.map((cred, i) => (
              <span key={cred.text} className="contents">
                {i > 0 && (
                  <span className="hidden sm:inline-block h-4 w-px bg-border" />
                )}
                <span>{cred.text}</span>
              </span>
            ))}
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
