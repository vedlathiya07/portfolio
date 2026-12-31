import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      const docEl = document.documentElement;
      const scrollBottom = window.scrollY + window.innerHeight;
      const nearBottom = scrollBottom >= docEl.scrollHeight - 24;

      if (nearBottom) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const triggerY = Math.min(window.innerHeight * 0.34, 240);
      let current = '';

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > 80) {
          current = el.id;
        }
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [sectionIds]);

  return activeId;
}
