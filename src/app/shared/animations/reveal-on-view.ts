export function observeRevealElements(
  document: Document,
  scope: ParentNode = document,
): IntersectionObserver | null {
  const view = document.defaultView;

  if (
    !view ||
    (typeof view.matchMedia === 'function' &&
      view.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
    typeof view.IntersectionObserver !== 'function'
  ) {
    return null;
  }

  const items = Array.from(scope.querySelectorAll<HTMLElement>('[data-reveal]'));

  if (!items.length) {
    return null;
  }

  const observer = new view.IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        (entry.target as HTMLElement).classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );

  for (const item of items) {
    item.classList.add('is-reveal-ready');
    observer.observe(item);
  }

  return observer;
}
