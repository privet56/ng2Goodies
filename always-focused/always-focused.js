// ==UserScript==
// @name         Always focused
// @match        *://*/*
// @match        file:///*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  // Diagnostics: "loading body: false" means the script started early enough
  console.log('Always focused:', document.readyState, 'body:', !!document.body);

  // Report the page as permanently visible and focused
  const define = (name, value) =>
    Object.defineProperty(Document.prototype, name, {
      configurable: true,
      get: () => value,
    });

  define('hidden', false);
  define('visibilityState', 'visible');
  define('webkitHidden', false);
  define('webkitVisibilityState', 'visible');
  Document.prototype.hasFocus = () => true;

  // True for window and document, also when `window` is a sandbox proxy
  const isWindowOrDocument = (t) =>
    !t || t.nodeType === undefined || t.nodeType === Node.DOCUMENT_NODE;

  // Hide tab switches and background tab suspension
  for (const type of [
    'visibilitychange',
    'webkitvisibilitychange',
    'freeze',
    'resume',
  ]) {
    window.addEventListener(type, (e) => e.stopImmediatePropagation(), true);
  }

  // Hide window focus loss, but keep normal blur events between fields.
  // When the window loses focus, the field remains document.activeElement;
  // when the user moves to another field, it does not.
  for (const type of ['blur', 'focusout']) {
    window.addEventListener(
      type,
      (e) => {
        if (isWindowOrDocument(e.target) || e.target === document.activeElement) {
          e.stopImmediatePropagation();
        }
      },
      true
    );
  }

  // Hide the window regaining focus
  window.addEventListener(
    'focus',
    (e) => {
      if (isWindowOrDocument(e.target)) {
        e.stopImmediatePropagation();
      }
    },
    true
  );
})();function consti() {

}

consti.prototype = {

};
