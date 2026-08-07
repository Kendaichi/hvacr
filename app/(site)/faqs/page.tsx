import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import FaqAccordion from "@/components/FaqAccordion";
import AnimatedSection from "@/components/AnimatedSection";
import { MessageCircleQuestion, Phone } from "lucide-react";
import { getPageContent } from "@/lib/content/page-content.server";
import { FAQS_DEFAULT } from "@/lib/content/registry";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  name: "Frequently Asked Questions | HVACR Group",
  url: "https://hvacrgroup.com.au/faqs",
  description:
    "Answers to the most common questions about HVACR Group's services, licensing, coverage, and trade processes.",
};

export async function generateMetadata(): Promise<Metadata> {
  const c = await getPageContent("/faqs", FAQS_DEFAULT);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: "https://hvacrgroup.com.au/faqs" },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: "https://hvacrgroup.com.au/faqs",
    },
    twitter: {
      title: c.metaTitle,
      description: c.metaDescription,
    },
  };
}

export default async function FaqsPage() {
  const supabase = await createClient();
  const c = await getPageContent("/faqs", FAQS_DEFAULT);

  const { data: faqs } = await supabase
    .from("faqs")
    .select("id, question, answer")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  const publishedFaqs = faqs ?? [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-navy diagonal-texture -mt-18 pt-26 sm:pt-32 md:pt-43 pb-14 sm:pb-16 md:pb-20 lg:pb-25">
        <div className="container-main">
          <p className="hero-eyebrow mb-3 sm:mb-4">{c.heroEyebrow}</p>
          <h1 className="font-display font-extrabold text-primary-foreground text-[32px] sm:text-[40px] md:text-[56px] leading-tight mb-4">
            {c.heroPrefix}
            <span className="border-b-4 border-accent pb-1">{c.heroAccent}</span>
            {c.heroSuffix}
          </h1>
          <p className="text-primary-foreground/70 font-body text-base sm:text-lg max-w-137.5">
            {c.heroSubtitle}
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-card">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-12 sm:mb-14">
                <p className="hero-eyebrow mb-3">{c.listEyebrow}</p>
                <h2 className="section-heading">{c.listHeading}</h2>
                <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
                  {c.listIntro}
                </p>
              </div>
            </AnimatedSection>

            {publishedFaqs.length > 0 ? (
              <FaqAccordion faqs={publishedFaqs} />
            ) : (
              <AnimatedSection>
                <div className="text-center py-16 card-elevated">
                  <MessageCircleQuestion className="w-12 h-12 text-accent/50 mx-auto mb-4" />
                  <h3 className="font-display font-bold text-charcoal text-xl mb-2">
                    {c.emptyHeading}
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                    {c.emptyText}
                  </p>
                  <a
                    href="/contact"
                    className="btn-primary rounded-full mt-6 inline-flex"
                  >
                    Contact Us
                  </a>
                </div>
              </AnimatedSection>
            )}
          </div>
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="section-padding bg-surface diagonal-texture-light">
        <div className="container-main">
          <AnimatedSection>
            <div className="max-w-2xl mx-auto text-center">
              <p className="hero-eyebrow mb-3">{c.ctaEyebrow}</p>
              <h2 className="section-heading mb-5">{c.ctaHeading}</h2>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
                {c.ctaIntro}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="/contact" className="btn-primary rounded-full px-8">
                  Send an Enquiry
                </a>
                <a
                  href="tel:1300227600"
                  className="btn-outline-navy rounded-full px-8 gap-2"
                >
                  <Phone className="w-4 h-4" />
                  1300 227 600
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
