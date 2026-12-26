/* zxing.js attend globalThis, absent avant Chrome 71. */
if (typeof globalThis === 'undefined') window.globalThis = window;
