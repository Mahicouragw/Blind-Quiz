// The page CSP is style-src 'self', which blocks inline styles: element.style writes are dropped
// silently, so the round timer ring, the progress bar and the Letters XP meter stopped updating.
// A <style> element is also treated as an inline style sheet by CSP (Chrome reports a violation
// for its empty text and again for its rules), so dynamic values go into a CONSTRUCTED stylesheet
// adopted by the document. That is a normal scripted stylesheet, not inline, and stays allowed.
// Browsers without adoptedStyleSheets fall back to a style element, which still works via CSSOM.
let sheet = null;

function ensureSheet() {
  if (sheet) return sheet;
  if (typeof CSSStyleSheet === 'function' && 'adoptedStyleSheets' in Document.prototype) {
    try {
      sheet = new CSSStyleSheet();
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      return sheet;
    } catch {
      sheet = null;
    }
  }
  let el = document.getElementById('dynamic-style');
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
