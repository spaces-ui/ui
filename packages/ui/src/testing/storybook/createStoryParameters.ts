export const createStoryParameters = (
  _componentName: string,
  ...additionalParameters: Array<Record<string, any>>
): Record<string, any> => Object.assign({}, ...additionalParameters);
