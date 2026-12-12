export function smoothScrollTo(selector: string): void {
  const el = document.querySelector(selector);
  if (!el) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const targetY = el.getBoundingClientRect().top + window.scrollY - 12;

  if (prefersReduced) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  const duration = Math.min(820, Math.max(420, Math.abs(distance) * 0.42));
  let startTime: number | null = null;

  function easeOutQuint(t: number): number {
    return 1 - Math.pow(1 - t, 4);
  }

  function step(timestamp: number) {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutQuint(progress);
    window.scrollTo(0, startY + distance * eased);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}
