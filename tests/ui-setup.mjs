/* Shared jsdom + Testing Library bootstrap for component-level UI tests. */
import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';

const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

export async function setupUi() {
  const dom = new JSDOM('<!doctype html><html><body></body></html>', {
    url: 'http://localhost/',
    pretendToBeVisual: false,
  });
  const { window } = dom;
  const copy = [
    'document', 'HTMLElement', 'HTMLInputElement', 'HTMLTextAreaElement', 'HTMLButtonElement',
    'Element', 'Node', 'Event', 'MouseEvent', 'KeyboardEvent', 'CustomEvent', 'MutationObserver',
    'getComputedStyle', 'localStorage', 'sessionStorage', 'FileReader', 'Blob', 'File',
  ];
  for (const key of copy) {
    if (key === 'document') globalThis.document = window.document;
    else if (key === 'getComputedStyle') globalThis.getComputedStyle = window.getComputedStyle.bind(window);
    else globalThis[key] = window[key];
  }
  Object.defineProperty(globalThis, 'window', { value: window, configurable: true });
  Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
  const noopFrame = () => 0;
  window.requestAnimationFrame = noopFrame;
  window.cancelAnimationFrame = () => {};
  globalThis.requestAnimationFrame = noopFrame;
  globalThis.cancelAnimationFrame = () => {};
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  window.ResizeObserver = globalThis.ResizeObserver;
  window.matchMedia = window.matchMedia || (() => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  }));
  window.HTMLElement.prototype.scrollIntoView = function scrollIntoView() {};
  window.confirm = () => true;
  globalThis.__DSH_JSON_TREE_VERSION__ = packageJson.version;

  const React = await import('react');
  const rtl = await import('@testing-library/react');
  const { createDshPlugin } = await import('../src/client/dsh-plugin.js');
  return { dom, React, rtl, createDshPlugin };
}

export function createViewer(createDshPlugin) {
  let SidebarJsonViewer = null;
  let PasteTab = null;
  const registeredTabs = [];
  const disposers = [];
  const betterSidebar = {
    getFileViewers: () => [],
    registerFileViewer(definition) {
      SidebarJsonViewer = definition.component;
      return () => { SidebarJsonViewer = null; };
    },
    registerTab(definition) {
      registeredTabs.push(definition);
      if (definition && /paste$/.test(String(definition.id || ''))) {
        PasteTab = definition.component;
        return () => { PasteTab = null; };
      }
      return () => {};
    },
  };
  const documentPreviews = {
    register() { return () => {}; },
  };
  const locale = {
    register() { return () => {}; },
    bind() { return (key) => key; },
    getLocale() { return { active: 'en' }; },
  };
  const ctx = {
    effect(fn) {
      const dispose = fn();
      if (typeof dispose === 'function') disposers.push(dispose);
      return dispose;
    },
    locale,
    slots: {
      inject(name, fn) { return fn(); },
      register() { return () => {}; },
    },
    inject(deps, callback) {
      const scope = {
        betterSidebar,
        documentPreviews,
        effect: ctx.effect,
        get(name) {
          if (name === 'betterSidebar') return betterSidebar;
          if (name === 'documentPreviews') return documentPreviews;
          return undefined;
        },
      };
      callback(scope);
    },
  };
  createDshPlugin().apply(ctx);
  if (typeof SidebarJsonViewer !== 'function') throw new Error('sidebar viewer was not registered');
  return {
    SidebarJsonViewer,
    PasteTab,
    registeredTabs,
    dispose() {
      for (const dispose of disposers.reverse()) {
        try { dispose(); } catch (error) { /* teardown best effort */ }
      }
    },
  };
}
