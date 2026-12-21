import { noop } from '@spaces-ui/utils';
import * as jestDomMatchers from '@testing-library/jest-dom/matchers';
import 'vitest-axe/extend-expect';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, expect, vi } from 'vitest';
import failOnConsole from 'vitest-fail-on-console';

expect.extend(jestDomMatchers);

// In this environment `localStorage` may be unavailable or behave
// unstably (Node's experimental getter prints
// `ExperimentalWarning: localStorage is not available ...`). Replace it
// with a working in-memory implementation; this removes the warning (including when
// chai inspects `window` while formatting assertion messages) and gives
// tests a real `localStorage`.
class MemoryStorage implements Storage {
  private readonly store = new Map<string, string>();

  get length(): number {
    return this.store.size;
  }
  clear(): void {
    this.store.clear();
  }
  getItem(key: string): string | null {
    return this.store.has(key) ? (this.store.get(key) as string) : null;
  }
  key(index: number): string | null {
    return [...this.store.keys()][index] ?? null;
  }
  removeItem(key: string): void {
    this.store.delete(key);
  }
  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }
}
vi.stubGlobal('localStorage', new MemoryStorage());
vi.stubGlobal('sessionStorage', new MemoryStorage());

const ignoreList = [/.*usePatchChildren.test.tsx/, /.*warnOnce.test.ts/];

failOnConsole({
  shouldFailOnWarn: true,
  silenceMessage: (message) =>
    message.startsWith('The current testing environment is not configured to support act(') ||
    message.startsWith('Accessing element.ref was removed in React 19.'),
  skipTest: ({ testPath }) => {
    for (const pathExp of ignoreList) {
      const result = testPath && pathExp.test(testPath);
      if (result) {
        return true;
      }
    }

    return false;
  },
});

// React 19 checks this flag on every async update. We set
// it before each test: Testing Library's asyncWrapper temporarily changes
// the value and then restores the previous one.
beforeEach(() => {
  (
    globalThis as typeof globalThis & {
      IS_REACT_ACT_ENVIRONMENT?: boolean;
    }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

// Between tests, flush the pending real `setTimeout(0)` calls from
// `useRestoreFocus`/`useAutoFocus`. Otherwise the pending callbacks fire during
// the next test (real timers are not canceled by `vi.useFakeTimers`) and
// break focus in happy-dom. Register BEFORE `cleanup`: vitest runs
// `afterEach` in LIFO order, so this flush runs AFTER unmount —
// `useAutoFocus` has already canceled its timer (`clearTimeout`), and the
// `useRestoreFocus` callback runs on a removed element as a no-op.
// Skip if fake timers are active: `setTimeout(0)` under fake timers never
// resolves without `vi.runAllTimers()` and would hang `afterEach`.
afterEach(async () => {
  if (!vi.isFakeTimers()) {
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
});

// Register after failOnConsole so cleanup runs first even if
// the console.error check in afterEach fails.
afterEach(cleanup);

vi.stubGlobal('jest', { advanceTimersByTime: vi.advanceTimersByTime.bind(vi) });

const _origGetComputedStyle = globalThis.getComputedStyle;

globalThis.getComputedStyle = function (el: Element, pseudoElt?: string | null) {
  // If a pseudo-element is requested, return a "fake" CSSStyleDeclaration
  if (pseudoElt && pseudoElt.startsWith('::')) {
    // minimal implementation for axe/core — getPropertyValue('content') and any other properties
    const fakeStyle: any = {
      getPropertyValue: (prop: string) => {
        if (prop === 'content') {
          return '""';
        } // sometimes it must not be empty, at least a string
        return '';
      },
      // sometimes code accesses properties directly
      content: '""',
      display: '',
      // ...add frequently used fields here
    };

    // Optionally, make a Proxy so any access returns '' (not required)
    return new Proxy(fakeStyle, {
      get(target, prop) {
        return prop in target ? target[prop] : '';
      },
    }) as CSSStyleDeclaration;
  }

  // otherwise, the default behavior
  const computed = _origGetComputedStyle.call(globalThis, el);
  const inlineStyle = el instanceof HTMLElement ? el.style : null;

  // happy-dom differs from jsdom in ways that affect tests:
  //
  // 1. `getComputedStyle` is computed only for elements attached to
  //    `document` at call time; for detached elements it returns an empty
  //    `CSSStyleDeclaration` (without inline styles or defaults). jsdom
  //    returned inline styles regardless of attachment.
  //
  // 2. happy-dom resolves `var()` references in custom property values: if
  //    the target variable is not defined, `getPropertyValue('--x')` returns
  //    an empty string, although the inline style held the literal `var(--y)`. jsdom
  //    returned the literal unresolved, which tests rely on to check
  //    that the component passed `var(...)` into the inline style.
  //
  // 3. happy-dom does not register many CSS properties (`mask-image`,
  //    `mask-composite`, `mask-clip`, …): their IDL accessors (`el.style.maskImage`)
  //    store the value, but it reaches neither the CSS storage
  //    (`el.style.getPropertyValue('mask-image')` → `''`) nor
  //    `getComputedStyle`. In jsdom IDL accessors are synced with the storage,
  //    so `toHaveStyle({ maskImage: 'none' })` worked. We restore
  //    this by reading the inline style IDL accessor values as a fallback.
  //
  // Proxy the result to restore the jsdom behavior: when reading a property,
  // return the matching inline style first, then the value from `computed`.

  // Reads the inline value by property name in any notation (camelCase or
  // kebab-case). Tries the CSS storage first (`getPropertyValue` for kebab),
  // then the IDL accessor (camelCase), which in happy-dom holds
  // unregistered properties such as `maskImage`.
  const readInline = (property: string): string => {
    if (!inlineStyle) {
      return '';
    }
    const kebab = property.startsWith('--')
      ? property
      : property.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
    const fromStorage = inlineStyle.getPropertyValue(kebab);
    if (fromStorage) {
      return fromStorage;
    }
    const camel = property.startsWith('--')
      ? property
      : kebab.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    const fromIdl = (inlineStyle as unknown as Record<string, string>)[camel];
    return typeof fromIdl === 'string' ? fromIdl : '';
  };

  return new Proxy<CSSStyleDeclaration>(computed, {
    get(target, prop) {
      if (prop === 'getPropertyValue') {
        return (property: string) => {
          const inline = readInline(property);
          // For a custom property with `var()`, return the raw literal, as jsdom does.
          if (property.startsWith('--') && inline.includes('var(')) {
            return inline;
          }
          // For detached elements the inline style is the only source of values.
          if (!el.isConnected && inline) {
            return inline;
          }
          const native = target.getPropertyValue(property);
          // Restore the values of properties not registered in happy-dom
          // (see item 3 above) for attached elements.
          return native || inline;
        };
      }
      if (prop === 'length' || prop === 'item' || prop === Symbol.toPrimitive) {
        // `Reflect.get` with `receiver` (= Proxy) breaks happy-dom getters
        // that check `this instanceof CSSStyleDeclaration` (for example
        // `length`). Pass `target`, the real instance.
        return Reflect.get(target, prop, target);
      }
      // Direct property access (for example `cs.transform` / `cs.maskImage`).
      // For detached elements the inline style is the only source; for attached ones
      // it serves as a fallback for unregistered properties (item 3).
      const inline = readInline(String(prop));
      if (!el.isConnected && inline) {
        return inline;
      }
      const native = Reflect.get(target, prop, target);
      return native ?? (inline || undefined);
    },
  });
};

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  value: () => ({
    fillRect: noop,
    clearRect: noop,
    getImageData: () => ({ data: [] }),
    putImageData: noop,
    createImageData: () => [],
    setTransform: noop,
    drawImage: noop,
    save: noop,
    fillText: noop,
    restore: noop,
    beginPath: noop,
    moveTo: noop,
    lineTo: noop,
    closePath: noop,
    stroke: noop,
    translate: noop,
    scale: noop,
    rotate: noop,
    arc: noop,
    fill: noop,
    measureText: () => ({ width: 0 }),
    transform: noop,
    rect: noop,
    clip: noop,
  }),
});

// Not implemented in the test environment.
// https://jestjs.io/docs/manual-mocks
class DOMRectPolyfill {
  x = 0;
  y = 0;
  top = 0;
  right = 0;
  bottom = 0;
  left = 0;
  width = 0;
  height = 0;
  constructor(x = 0, y = 0, width = 0, height = 0) {
    this.x = x;
    this.y = y;
    this.top = y;
    this.right = x + width;
    this.bottom = y + height;
    this.left = x;
    this.width = width;
    this.height = height;
  }
  static fromRect(other?: DOMRectInit) {
    return new DOMRectPolyfill(other?.x, other?.y, other?.width, other?.height);
  }
  toJSON() {
    const { x, y, top, right, bottom, left, width, height } = this;
    return JSON.stringify({ x, y, top, right, bottom, left, width, height });
  }
}
vi.stubGlobal('DOMRect', DOMRectPolyfill);

// Not implemented in the test environment.
vi.stubGlobal(
  'matchMedia',
  vi.fn().mockImplementation((query: string) => ({
    matches: query === 'screen and (prefers-reduced-motion: reduce)' ? true : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
);

vi.stubGlobal('scrollTo', vi.fn());
Element.prototype.scrollTo = vi.fn();

// Mock ResizeObserver for testing environment
class MockResizeObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}
vi.stubGlobal('ResizeObserver', MockResizeObserver);

class FakeTransitionEvent extends Event {
  propertyName: string;
  elapsedTime: number;
  pseudoElement: string;

  constructor(type: string, init: Partial<TransitionEventInit & { pseudoElement?: string }> = {}) {
    super(type, { bubbles: true, cancelable: false });
    this.propertyName = init.propertyName || '';
    this.elapsedTime = init.elapsedTime ?? 0.0;
    this.pseudoElement = init.pseudoElement || '';
  }
}

// Replace globally
vi.stubGlobal('TransitionEvent', FakeTransitionEvent);

// happy-dom does not fully implement ARIA IDL reflection (`ARIAMixin`): properties
// like `element.ariaDisabled` are not synced with the matching
// `aria-disabled` attributes, and `element.role` without the attribute returns `''` instead of `null`.
// jsdom supports this, and tests rely on `el.ariaDisabled === 'true'`
// and `el.role === null`. Restore the behavior with getters/setters.
const ARIA_PROPS: ReadonlyArray<readonly [string, string]> = [
  ['ariaAtomic', 'aria-atomic'],
  ['ariaAutoComplete', 'aria-autocomplete'],
  ['ariaBrailleLabel', 'aria-braillelabel'],
  ['ariaBrailleRoleDescription', 'aria-brailleroledescription'],
  ['ariaBusy', 'aria-busy'],
  ['ariaChecked', 'aria-checked'],
  ['ariaColCount', 'aria-colcount'],
  ['ariaColIndex', 'aria-colindex'],
  ['ariaColSpan', 'aria-colspan'],
  ['ariaCurrent', 'aria-current'],
  ['ariaDescription', 'aria-description'],
  ['ariaDisabled', 'aria-disabled'],
  ['ariaExpanded', 'aria-expanded'],
  ['ariaHasPopup', 'aria-haspopup'],
  ['ariaHidden', 'aria-hidden'],
  ['ariaInvalid', 'aria-invalid'],
  ['ariaKeyShortcuts', 'aria-keyshortcuts'],
  ['ariaLabel', 'aria-label'],
  ['ariaLevel', 'aria-level'],
  ['ariaLive', 'aria-live'],
  ['ariaModal', 'aria-modal'],
  ['ariaMultiLine', 'aria-multiline'],
  ['ariaMultiSelectable', 'aria-multiselectable'],
  ['ariaOrientation', 'aria-orientation'],
  ['ariaPlaceholder', 'aria-placeholder'],
  ['ariaPosInSet', 'aria-posinset'],
  ['ariaPressed', 'aria-pressed'],
  ['ariaReadOnly', 'aria-readonly'],
  ['ariaRelevant', 'aria-relevant'],
  ['ariaRequired', 'aria-required'],
  ['ariaRoleDescription', 'aria-roledescription'],
  ['ariaRowCount', 'aria-rowcount'],
  ['ariaRowIndex', 'aria-rowindex'],
  ['ariaRowSpan', 'aria-rowspan'],
  ['ariaSelected', 'aria-selected'],
  ['ariaSetSize', 'aria-setsize'],
  ['ariaSort', 'aria-sort'],
  ['ariaValueMax', 'aria-valuemax'],
  ['ariaValueMin', 'aria-valuemin'],
  ['ariaValueNow', 'aria-valuenow'],
  ['ariaValueText', 'aria-valuetext'],
] as const;

const defineReflectedAttr = (proto: object, idlName: string, attrName: string): void => {
  Object.defineProperty(proto, idlName, {
    configurable: true,
    enumerable: true,
    get(this: Element): string | null {
      return this.getAttribute(attrName);
    },
    set(this: Element, value: string | null): void {
      if (value === null) {
        this.removeAttribute(attrName);
      } else {
        this.setAttribute(attrName, value);
      }
    },
  });
};

for (const [idlName, attrName] of ARIA_PROPS) {
  defineReflectedAttr(Element.prototype, idlName, attrName);
}
// `role` is reflected as `element.role` (null without the attribute).
defineReflectedAttr(Element.prototype, 'role', 'role');

// happy-dom `HTMLFormElement.reset()` restores `defaultValue` for `<input>`,
// but does not return `<select>` to the option with `defaultSelected`. jsdom does.
// Restore it manually after the native `reset`.
// eslint-disable-next-line @typescript-eslint/unbound-method
const _origFormReset = HTMLFormElement.prototype.reset;
HTMLFormElement.prototype.reset = function (this: HTMLFormElement): void {
  _origFormReset.call(this);
  // eslint-disable-next-line no-restricted-properties
  for (const sel of Array.from(this.querySelectorAll('select'))) {
    const defaultOption = Array.from(sel.options).find((opt) => opt.defaultSelected);
    if (defaultOption) {
      sel.value = defaultOption.value;
    } else if (sel.options.length > 0) {
      sel.selectedIndex = 0;
    }
  }
};

// happy-dom 20 marks `HTMLImageElement.complete = true` right after rendering
// `<img src>` (without actually loading), so `ImageBase` treats the image
// as loaded and dispatches `load` automatically. jsdom and happy-dom 18
// returned `false` for an unloaded image. Return `false` by default
// (tests that need `complete=true` mock it via `defineProperty`).
Object.defineProperty(HTMLImageElement.prototype, 'complete', {
  configurable: true,
  get(this: HTMLImageElement): boolean {
    return false;
  },
});

// Replacement for vitest.global-setup.ts
vi.stubEnv('TZ', 'UTC');
