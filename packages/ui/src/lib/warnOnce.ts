type WarnOnceType = 'log' | 'warn' | 'error';
export type WarnOnceHandler = (message: string, type?: WarnOnceType) => void;

export function warnOnce(zone: string): WarnOnceHandler {
  const didWarn = new Set<string>();

  return (message: string, type: WarnOnceType = 'warn') => {
    if (!didWarn.has(message)) {
      didWarn.add(message);

      const formattedMessage = `%c[Spaces UI/${zone}] ${message}`;
      const styles = type === 'log' ? 'color: steelblue; font-style: italic' : undefined;

      // eslint-disable-next-line no-console
      console[type](formattedMessage, styles);
    }
  };
}

function getA11yRuleUrl(ruleName: string): string {
  // see vitest-axe's axe-core dependency
  const AXE_CORE_MINOR_VERSION = '4.5';

  return `https://dequeuniversity.com/rules/axe/${AXE_CORE_MINOR_VERSION}/${ruleName}`;
}

export const COMMON_WARNINGS = {
  a11y: {
    'button-name': `a11y: A button must contain text available to screen readers. To fix this, pass text or the aria-label prop to the component.
${getA11yRuleUrl('button-name')}`,
    'link-name': `a11y: A link must contain text available to screen readers. To fix this, pass text or the aria-label prop to the component.
${getA11yRuleUrl('link-name')}`,
    'image-alt': `a11y: An image must have alternative text that describes it. To fix this, pass the alt prop to the component.
${getA11yRuleUrl('image-alt')}`,
    'aria-allowed-attr': `a11y: The element that opens a floating layer must be interactive, otherwise screen readers will not announce the expanded state. To fix this, pass a button, a link or an element with a suitable role in children.
${getA11yRuleUrl('aria-allowed-attr')}`,
  },
};
