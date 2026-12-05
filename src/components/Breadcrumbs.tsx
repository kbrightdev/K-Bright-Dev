import type { MouseEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbCrumb } from '../data/seoRoutes';

interface BreadcrumbsProps {
  items: BreadcrumbCrumb[];
  onNavigate: (path: string) => void;
}

export function Breadcrumbs({ items, onNavigate }: BreadcrumbsProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-muted-text">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((crumb, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={crumb.path} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight className="w-3.5 h-3.5 text-muted-rose" aria-hidden="true" />
              ) : null}
              {isLast ? (
                <span aria-current="page" className="text-warm-ivory font-medium">
                  {crumb.name}
                </span>
              ) : (
                <a
                  href={crumb.path}
                  onClick={(e) => handleLinkClick(e, crumb.path)}
                  data-cursor-text={crumb.path === '/' ? 'Home' : 'Back'}
                  className="text-secondary-light hover:text-dusty-blush transition-colors"
                >
                  {crumb.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
