/**
 * Helper to pass external CSS class names into React Native Web components
 * alongside StyleSheet styles via styleq's $$css convention.
 */
export function css(...classes) {
  const tokens = classes
    .filter(Boolean)
    .flatMap((c) => String(c).split(/\s+/))
    .filter(Boolean);

  if (tokens.length === 0) return null;

  const styleObj = { $$css: true };
  for (const token of tokens) {
    styleObj[token] = token;
  }
  return styleObj;
}

/**
 * Smooth-scroll to a section element by DOM id (on web).
 */
export function scrollToSection(sectionId) {
  if (typeof document !== 'undefined') {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
