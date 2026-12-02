import Link from 'next/link';
import type { ReactNode } from 'react';
import { isExternalHref, toInternalHref } from '@/lib/smart-link';

export { isExternalHref, toInternalHref };

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

/**
 * Internal → Next.js Link (including same-origin absolute URLs).
 * External → <a> with nofollow (+ noopener noreferrer).
 */
export default function SmartLink({ href, children, className }: Props) {
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="nofollow noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={toInternalHref(href)} className={className}>
      {children}
    </Link>
  );
}
