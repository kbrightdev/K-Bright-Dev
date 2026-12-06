import { ArrowUpRight, Briefcase, Globe, Mail, MessageCircle } from 'lucide-react';
import { BRAND, OFFICIAL_PROFILES } from '../data/portfolioData';
import { MagneticWrapper, RevealBlock, TiltSpotlightCard } from './motion/MotionPrimitives';

interface FinalCtaProfilesSectionProps {
  onBookSlot: () => void;
}

const PROFILE_ICONS: Record<string, typeof MessageCircle> = {
  whatsapp: MessageCircle,
  email: Mail,
  behance: Globe,
  linkedin: Briefcase,
};

export function FinalCtaProfilesSection({ onBookSlot }: FinalCtaProfilesSectionProps) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative py-20 sm:py-24 bg-dark-surface border-b border-subtle-border overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(116,1,23,0.18)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 space-y-12">
        {/* Final CTA Banner */}
        <RevealBlock>
          <div className="rounded-2xl border border-muted-rose/40 glass-burgundy p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-dusty-blush">
                K BRIGHT · PELUMI BABALOLA
              </p>
              <h2
                id="final-cta-heading"
                className="font-display text-3xl sm:text-5xl tracking-[0.02em] leading-[1.02] text-warm-ivory"
              >
                Ready to launch or scale a high-converting Shopify store?
              </h2>
              <p className="text-sm sm:text-base leading-[1.7] font-normal text-soft-rose/90">
                Book a direct project slot above, email{' '}
                <a
                  href={`mailto:${BRAND.emailPlaceholder}`}
                  className="text-warm-ivory font-semibold underline underline-offset-2 hover:text-dusty-blush"
                >
                  {BRAND.emailPlaceholder}
                </a>
                , or message Pelumi Babalola (K Bright) on WhatsApp to discuss your Shopify
                storefront, redesign, or custom Liquid build.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <MagneticWrapper strength={0.2}>
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    onBookSlot();
                  }}
                  data-cursor-text="Book"
                  className="btn-sheen group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-warm-ivory bg-wine-red hover:bg-dark-wine border border-dusty-blush/35 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>BOOK A PROJECT SLOT</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.16}>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="WhatsApp"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-warm-ivory bg-near-black/75 hover:bg-near-black border border-muted-rose/45 hover:border-dusty-blush/65 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-dusty-blush" />
                  <span>CHAT ON WHATSAPP</span>
                </a>
              </MagneticWrapper>
            </div>
          </div>
        </RevealBlock>

        {/* Official Profiles Grid (4 Verified Channels Only) */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-dusty-blush">
              Official Contact &amp; Verified Profiles
            </p>
            <p className="text-xs text-muted-text">Akure, Ondo State, Nigeria · Remote Worldwide</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OFFICIAL_PROFILES.map((profile, idx) => {
              const Icon = PROFILE_ICONS[profile.id] ?? Globe;
              return (
                <RevealBlock key={profile.id} delay={idx * 0.06} className="h-full">
                  <TiltSpotlightCard
                    spotlightColor="rgba(116, 1, 23, 0.22)"
                    tiltMax={2.2}
                    className="h-full rounded-xl border border-subtle-border hover:border-muted-rose/65 glass-card transition-colors duration-200"
                  >
                    <a
                      href={profile.href}
                      target={profile.external ? '_blank' : undefined}
                      rel={profile.external ? 'noopener noreferrer' : undefined}
                      data-cursor-text={profile.platform}
                      className="h-full p-6 flex flex-col justify-between gap-5 group"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-9 h-9 rounded-lg border border-muted-rose/45 bg-deep-burgundy flex items-center justify-center text-soft-rose group-hover:bg-wine-red transition-colors">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-dusty-blush">
                          {profile.badge}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-text">
                          {profile.platform}
                        </p>
                        <p className="mt-1 text-sm sm:text-base font-semibold text-warm-ivory group-hover:text-soft-rose transition-colors break-all flex items-center justify-between gap-2">
                          <span>{profile.handle}</span>
                          <ArrowUpRight className="w-4 h-4 text-dusty-blush shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </p>
                      </div>
                    </a>
                  </TiltSpotlightCard>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
