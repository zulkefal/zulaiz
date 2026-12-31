import Link from "next/link";
import { CaretDownIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA, menuGroups, nav, site } from "@/lib/site";
import { Container } from "@/components/ui";
import { Logo } from "@/components/logo";
import { FooterWordmark } from "@/components/footer-wordmark";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-sunken">
      <Container className="pb-6 pt-14 sm:pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-8">
          <div>
            <Logo />
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted">
              B2B LinkedIn outreach, appointment setting and prospect lists,
              sent by hand. Customer support as a second service.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {/*
                Leaves the site, so it opens in a new tab. noopener stops the
                new page reaching back through window.opener, and noreferrer
                withholds the referrer header.

                Drawn as LinkedIn's own tile, white mark on LinkedIn blue, so it
                reads as LinkedIn at a glance. A third-party brand colour, like
                the tool logos, so it sits outside the one-accent rule.
              */}
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zulaiz on LinkedIn, opens in a new tab"
                className="grid size-11 place-items-center rounded-[10px] bg-[#0a66c2] text-white shadow-[0_10px_24px_-14px_rgba(10,102,194,0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#004182]"
              >
                <LinkedinLogoIcon weight="fill" className="size-6" />
              </a>
              {/* Instagram's own gradient, for the same reason as the blue above. */}
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zulaiz on Instagram, opens in a new tab"
                className="grid size-11 place-items-center rounded-[10px] bg-[linear-gradient(45deg,#f9ce34_0%,#ee2a7b_50%,#6228d7_100%)] text-white shadow-[0_10px_24px_-14px_rgba(238,42,123,0.8)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110"
              >
                <InstagramLogoIcon weight="regular" className="size-6" />
              </a>
            </div>
          </div>

          {/* Outreach, then the support services under "Other services",
              with the ecommerce parts tucked under their door. */}
          {menuGroups().map((group, gi) => (
            <nav key={group.label} aria-label={group.label}>
              <h2 className="text-sm font-semibold text-text">
                {gi === 0 ? "Services" : group.label}
              </h2>
              <ul className="mt-4 grid gap-2.5">
                {group.items.filter((item) => item.footer !== false).map((item) => (
                  <li key={item.href}>
                    {item.parts?.length ? (
                      /* Closed until clicked. The door page itself is the
                         first link inside, so the footer still links to it. */
                      <details className="group">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-sm text-sm text-muted transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                          {item.label}
                          <CaretDownIcon
                            weight="bold"
                            aria-hidden
                            className="size-3.5 transition-transform duration-200 group-open:rotate-180"
                          />
                        </summary>
                        <ul className="mt-2 grid gap-1.5 border-l border-line pl-3">
                          <li>
                            <Link
                              href={item.href}
                              className="text-sm text-subtle transition-colors hover:text-accent"
                            >
                              Overview
                            </Link>
                          </li>
                          {item.parts.map((part) => (
                            <li key={part.slug}>
                              <Link
                                href={part.href}
                                className="text-sm text-subtle transition-colors hover:text-accent"
                              >
                                {part.navLabel}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm text-muted transition-colors hover:text-accent"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Company">
            <h2 className="text-sm font-semibold text-text">Company</h2>
            <ul className="mt-4 grid gap-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-accent">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-accent">
              Terms
            </Link>
            <Link
              href={CTA.primaryHref}
              className="font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              {CTA.primary}
            </Link>
          </div>
        </div>

        <FooterWordmark text={site.name} />
      </Container>
    </footer>
  );
}
