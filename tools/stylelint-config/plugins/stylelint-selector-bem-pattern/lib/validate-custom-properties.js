import stylelint from 'stylelint';
import { ruleName } from '../index.js';
import { shouldIgnoreCustomProperty } from './should-ignore-custom-property.js';
export function validateCustomProperties(config) {
  config.rule.walkDecls((declaration) => {
    const property = declaration.prop;
    if (property.indexOf('--') !== 0) {
      return;
    }
    if (shouldIgnoreCustomProperty(property, declaration, config.ignorePattern)) {
      return;
    }
    if (property.indexOf(`${config.componentName}-`) === 2) {
      return;
    }
    stylelint.utils.report({
      ruleName,
      message: `Invalid custom property name "${property}": a component's custom properties must start with the component name`,
      node: declaration,
      result: config.result,
    });
  });
}
