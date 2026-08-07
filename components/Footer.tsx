import Image from "next/image";
import Link from "next/link";
import { getPublicSettings, parseLinks } from "@/lib/settings.server";

const DEFAULTS = {
  description:
    "Queensland's most trusted refrigeration and climate control group. Three specialist brands united by quality, compliance, and lasting relationships.",
  address: "Kelvin Grove, QLD 4059",
  phone: "1300 227 600",
  email: "info@hvacrgroup.com.au",
  abn: "43 672 578 264",
  credentials: "ARCtick Licensed | QBCC Certified | Veteran-Owned",
  copyright_name: "HVACR Group Pty Ltd",
  quick_links: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/brands", label: "Our Brands" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact Us" },
  ],
  brands_heading: "Our Brands",
  brands_links: [
    { href: "https://acrorefrigeration.com.au", label: "Acro Refrigeration" },
    { href: "https://shelair.com.au", label: "Shelair" },
    { href: "https://koolacube.com.au", label: "Koolacube" },
  ],
};

/** True for links that point off-site (open in a new tab). */
function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export default async function Footer() {
  const settings = await getPublicSettings();

  const description = settings.footer_description || DEFAULTS.description;
  const address = settings.contact_address || DEFAULTS.address;
  const phone = settings.contact_phone || DEFAULTS.phone;
  const email = settings.contact_email || DEFAULTS.email;
  const abn = settings.footer_abn || DEFAULTS.abn;
  const copyrightName = settings.footer_copyright_name || DEFAULTS.copyright_name;
  const quickLinks = parseLinks(settings.footer_quick_links, DEFAULTS.quick_links);
  const brandsHeading = settings.footer_brands_heading || DEFAULTS.brands_heading;
  const brandsLinks = parseLinks(settings.footer_brands_links, DEFAULTS.brands_links);
  const credentials = (settings.footer_credentials || DEFAULTS.credentials)
    .split("|")
    .map((c) => c.trim())
    .filter(Boolean);

  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <footer className="bg-navy diagonal-texture text-primary-foreground">
      <div className="container-main py-12 sm:py-14 md:py-16">
        <div
          className={`grid sm:grid-cols-2 gap-8 sm:gap-10 md:gap-12 ${
            brandsLinks.length > 0 ? "md:grid-cols-4" : "md:grid-cols-3"
          }`}
        >
          <div className="sm:col-span-2 md:col-span-1">
            <div className="bg-white rounded-md inline-block p-3 mb-4">
              <Image
                src="/hvacr-logo-web.webp"
                alt="HVACR Pty Ltd"
                width={330}
                height={90}
                className="h-8 sm:h-10 w-auto"
              />
            </div>
            <p className="text-primary-foreground/70 font-body text-sm leading-relaxed max-w-md">
              {description}
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-base sm:text-lg mb-3 sm:mb-4">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {quickLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="text-primary-foreground/70 hover:text-accent transition-colors text-sm font-body"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {brandsLinks.length > 0 && (
            <div>
              <h4 className="font-display font-bold text-base sm:text-lg mb-3 sm:mb-4">
                {brandsHeading}
              </h4>
              <nav className="flex flex-col gap-2" aria-label="Our brands">
                {brandsLinks.map((link) => (
                  <a
                    key={link.href + link.label}
                    href={link.href}
                    target={isExternal(link.href) ? "_blank" : undefined}
                    rel={isExternal(link.href) ? "noopener noreferrer" : undefined}
                    className="text-primary-foreground/70 hover:text-accent transition-colors text-sm font-body"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          )}

          <div>
            <h4 className="font-display font-bold text-base sm:text-lg mb-3 sm:mb-4">
              Contact
            </h4>
            <address className="not-italic text-primary-foreground/70 text-sm font-body space-y-2">
              <p>{address}</p>
              <p>
                <a
                  href={phoneHref}
                  className="hover:text-accent transition-colors"
                >
                  {phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${email}`}
                  className="hover:text-accent transition-colors break-all"
                >
                  {email}
                </a>
              </p>
              <p className="pt-2 text-primary-foreground/50 text-xs">
                ABN: {abn}
              </p>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-accent/30">
        <div className="container-main py-5 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 text-center md:text-left">
          <p className="text-primary-foreground/50 text-xs font-body order-2 md:order-1">
            © {new Date().getFullYear()} {copyrightName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-1 text-primary-foreground/40 text-xs font-body order-1 md:order-2">
            {credentials.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
