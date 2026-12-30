'use client';
import { useEffect } from 'react';

export function TocSync({ ids }: { ids: string[] }) {
  useEffect(() => {
    const heads = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('#ast-page [data-toc-link]')
    );
    if (!heads.length || !links.length) return;
    const setActive = (id: string) => {
      links.forEach((link) => {
        if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0, 0.25, 0.6] }
    );
    heads.forEach((head) => observer.observe(head));
    const closeMobile = () => {
      const details = document.querySelector<HTMLDetailsElement>('#ast-page .ast-mobile-toc');
      if (details) details.open = false;
    };
    links.forEach((link) => link.addEventListener('click', closeMobile));
    setActive(heads[0].id);
    return () => {
      observer.disconnect();
      links.forEach((link) => link.removeEventListener('click', closeMobile));
    };
  }, [ids]);
  return null;
}
