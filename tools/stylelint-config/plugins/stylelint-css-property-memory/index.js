import stylelint from 'stylelint';
export const message =
  'Do not use CSS variables inside the universal selector: it can lead to high memory usage';
export const ruleName = 'plugin/css-property-memory';
const messages = stylelint.utils.ruleMessages(ruleName, {});
const meta = {
  url: 'https://github.com/spaces-ui/ui/tree/main/tools/stylelint-config/docs/stylelint-css-property-memory',
};
const ruleFunction = () => {
  return (root, result) => {
    root.walkRules(/\*/, (node) => {
      node.walkDecls(/^--/, (node) => {
        stylelint.utils.report({
          ruleName,
          node,
          result,
          message,
        });
      });
    });
  };
};
ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
ruleFunction.meta = meta;
export default stylelint.createPlugin(ruleName, ruleFunction);
