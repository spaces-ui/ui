import stylelint from 'stylelint';
import { isRegExp } from './lib/utils.js';
import { process } from './process.js';
function isString(object) {
  return typeof object === 'string';
}
function isFunction(object) {
  return typeof object === 'function';
}
function isStringOrRegExp(object) {
  return isString(object) || isRegExp(object);
}
function isStringOrFunction(object) {
  return isString(object) || isFunction(object);
}
function isBoolean(object) {
  return typeof object === 'boolean';
}
const optionsSchema = {
  preset: ['suit', 'bem'],
  presetOptions: function () {
    return true;
  },
  componentName: [isStringOrRegExp],
  componentSelectors: [
    (pattern) => {
      if (isStringOrFunction(pattern)) {
        return true;
      }
      if (!pattern.initial) {
        return false;
      }
      if (!isStringOrFunction(pattern.initial)) {
        return false;
      }
      if (pattern.combined && !isStringOrFunction(pattern.combined)) {
        return false;
      }
      return true;
    },
  ],
  implicitComponents: [
    isBoolean,
    isString,
    function (pattern) {
      return Array.isArray(pattern) && pattern.every(isString);
    },
  ],
  implicitUtilities: [
    isBoolean,
    isString,
    function (pattern) {
      return Array.isArray(pattern) && pattern.every(isString);
    },
  ],
  utilitySelectors: [isStringOrRegExp],
  ignoreSelectors: [
    isStringOrRegExp,
    function (pattern) {
      if (!Array.isArray(pattern)) {
        return isStringOrRegExp(pattern);
      }
      return pattern.every(isStringOrRegExp);
    },
  ],
  ignoreCustomProperties: [
    isStringOrRegExp,
    function (pattern) {
      if (!Array.isArray(pattern)) {
        return isStringOrRegExp(pattern);
      }
      return pattern.every(isStringOrRegExp);
    },
  ],
};
export const ruleName = 'plugin/selector-bem-pattern';
const messages = stylelint.utils.ruleMessages(ruleName, {});
const ruleFunction = (primaryOption) => {
  return (root, result) => {
    const isValid = stylelint.utils.validateOptions(result, ruleName, {
      actual: primaryOption,
      possible: optionsSchema,
    });
    if (!isValid) {
      return;
    }
    process(primaryOption, root, result);
  };
};
ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
export default stylelint.createPlugin(ruleName, ruleFunction);
