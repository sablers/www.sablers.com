// Language picker. Every locale is its own prerendered page (see tools/build.mjs),
// so the URL alone decides the page language and nothing here redirects.
// The picker is a <details> menu of real links that works without JavaScript;
// this script only closes it on outside click / Escape and remembers the
// visitor's manual choice. The remembered choice is used by 404.html to pick a
// language for paths without a locale prefix; it never moves anyone off `/`.

const storageKey = 'sablers-language';

function rememberLanguage(tag) {
  try {
    localStorage.setItem(storageKey, tag);
  } catch {
    // Storage can be blocked; the link still navigates.
  }
}

const picker = document.querySelector('.picker');

if (picker) {
  const summary = picker.querySelector('summary');
  const list = picker.querySelector('.picker-list');
  const close = (returnFocus = false) => {
    if (!picker.open) return;
    picker.open = false;
    if (returnFocus) summary.focus();
  };

  list.addEventListener('click', (event) => {
    const link = event.target.closest('a[hreflang]');
    if (link) rememberLanguage(link.getAttribute('hreflang'));
  });

  // Safari doesn't focus links on click; keep focus where it is so the
  // focusout handler below doesn't close the menu before the click lands.
  list.addEventListener('mousedown', (event) => event.preventDefault());

  picker.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    }
  });

  picker.addEventListener('focusout', (event) => {
    if (!picker.contains(event.relatedTarget)) close();
  });

  document.addEventListener('click', (event) => {
    if (!picker.contains(event.target)) close();
  });
}
