// Smooth scrolling (Lenis). Skipped when the visitor prefers reduced motion;
// touch devices keep native scrolling (Lenis default).
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.Lenis) {
  new Lenis({ autoRaf: true, anchors: true });
}
