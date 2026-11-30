import { BRAND } from '../data/portfolioData';
import { SEO_ROUTES } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';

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
    <div className="bg-[#03060D]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-12 sm:pt-16 space-y-5">
        <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white max-w-3xl">
          {routeMeta.h1}
        </h1>
        <p className="text-base sm:text-lg text-[#A7B4D1] max-w-2xl">
          {BRAND.owner} is an independent website developer based in {BRAND.baseCountry}, working
          with businesses worldwide on Shopify, WordPress, Squarespace, e-commerce, and custom web
          projects.
        </p>
      </div>

      <ContactSection
        selectedPackageName={selectedPackageName}
        inquiryContextNote={inquiryContextNote}
        inquiryTriggerCount={inquiryTriggerCount}
      />
    </div>
  );
}
