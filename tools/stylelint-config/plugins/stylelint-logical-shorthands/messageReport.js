function wrapString(value, wrap) {
  return wrap + value + wrap;
}
function wrapValue(value) {
  return wrapString(value, '`');
}
function messageReportBuilder(prop, logicalExample) {
  const logicalProps = logicalExample.map(wrapValue).join(', ');
  return `Physical values of the ${wrapValue(prop)} property are not allowed. Use logical properties (${logicalProps})`;
}
export function messageReportSimple(prop) {
  const logicalProps = ['-block', '-inline'].map((suffix) => prop + suffix);
  return messageReportBuilder(prop, logicalProps);
}
export function messageReportBorder(prop) {
  const logicalProps = ['-block-', '-inline-'].map((suffix) => prop.replace('-', suffix));
  return messageReportBuilder(prop, logicalProps);
}
export function messageReportBorderRadius(prop) {
  const logicalProps = ['-start-start-', '-start-end-', '-end-end-', '-end-start-'].map((suffix) =>
    prop.replace('-', suffix),
  );
  return messageReportBuilder(prop, logicalProps);
}
