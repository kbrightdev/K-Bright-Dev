import { BRAND } from '../data/portfolioData';
import { SEO_ROUTES } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { KineticHeadline, RevealBlock } from '../components/motion/MotionPrimitives';

interface ContactPageProps {
  selectedPackageName: string;
  inquiryContextNote: string;
  inquiryTriggerCount: number;
  onNavigate: (path: string) => void;
}

export function ContactPage({
  selectedPackageName,
  inquiryContextNote,
  inquiryTriggerCount,
  onNavigate,
}: ContactPageProps) {
  const routeMeta = SEO_ROUTES['/contact/'];

  return (
    <div className="bg-near-black">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-12 sm:pt-16 space-y-5">
        <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />
        <KineticHeadline
          as="h1"
          immediate={true}
          className="font-display text-[2.75rem] sm:text-[3.75rem] lg:text-[4.35rem] tracking-[0.02em] leading-[0.98] text-warm-ivory max-w-3xl"
          segments={[{ text: routeMeta.h1 }]}
        />
        <RevealBlock immediate={true} delay={0.14} yOffset={10}>
          <p className="text-base leading-[1.7] font-normal text-secondary-light max-w-2xl">
            {BRAND.owner} is the founder of {BRAND.titleName} in {BRAND.location}, building
            high-converting Shopify OS 2.0 storefronts, CRO redesigns, and custom Liquid experiences
            for clients worldwide remotely.
          </p>
        </RevealBlock>
      </div>

      <ContactSection
        selectedPackageName={selectedPackageName}
        inquiryContextNote={inquiryContextNote}
        inquiryTriggerCount={inquiryTriggerCount}
      />
    </div>
  );
}
