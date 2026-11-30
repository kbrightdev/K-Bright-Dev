import type { MouseEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../data/portfolioData';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="bg-[#03060D] py-24 sm:py-32 border-b border-[#111B36]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl rounded-2xl border border-[#192950] bg-gradient-to-b from-[#081229] to-[#060D1E] p-8 sm:p-12 space-y-6">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#60A5FA] tabular-nums">
            Error 404 · {BRAND.titleName}
          </p>

          <h1
            id="not-found-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white"
          >
            Page Not Found
          </h1>

          <p className="text-base leading-relaxed text-[#A7B4D1]">
            The page you requested does not exist or may have moved. Use the links below to explore
            K Bright Dev services, portfolio projects, or get in touch with Pelumi.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Homepage</span>
            </a>

            <a
              href="/projects/"
              onClick={(e) => handleLink(e, '/projects/')}
              className="px-5 py-3 text-sm font-semibold text-[#E2EAFF] bg-[#0B1736] hover:bg-[#132452] border border-[#1E3160] rounded-lg transition-colors"
            >
              View Projects
            </a>

            <a
              href="/contact/"
              onClick={(e) => handleLink(e, '/contact/')}
              className="px-5 py-3 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
            >
              Contact Pelumi →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
