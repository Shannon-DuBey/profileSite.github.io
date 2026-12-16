import { useEffect, useState } from 'react';

// Returns the id (from `ids`) of the element currently crossing the middle of the viewport.
export default function useActiveId(ids) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join('|');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-35% 0px -55% 0px' });
    key.split('|').map(id => document.getElementById(id)).filter(Boolean).forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return active;
}
