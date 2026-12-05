// The page CSP (index.html: style-src 'self') blocks inline styles, so writing element.style.*
// is dropped by the browser without an error the player can see: the round timer ring, the
// progress bar and the Letters XP meter all stayed empty. Dynamic values therefore go through a
// stylesheet this module owns — CSS rules inserted via CSSOM are not inline styles and stay
// allowed, so the CSP keeps its strict 'self' policy.
let el = null;
let sheet = null;

function ensureSheet() {
  if (sheet && el && el.isConnected) return sheet;
  el = document.getElementById('dynamic-style');
  if (!el) {
    el = document.createElement('style');
    el.id = 'dynamic-style';
    document.head.append(el);
  }
  sheet = el.sheet;
  return sheet;
}

/** Sets one CSS declaration on a selector, reusing the rule when it already exists. */
export function cssVar(selector, name, value) {
  const s = ensureSheet();
  if (!s) return false;
  for (let i = 0; i < s.cssRules.length; i++) {
    if (s.cssRules[i].selectorText === selector) {
      s.cssRules[i].style.setProperty(name, value);
      return true;
    }
  }
  s.insertRule(`${selector}{${name}:${value}}`, s.cssRules.length);
  return true;
}
