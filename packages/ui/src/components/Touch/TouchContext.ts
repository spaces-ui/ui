import * as React from 'react';

/**
 * Context for components that use Touch as the root wrapper
 * and must not prevent touch events of child components from bubbling.
 */
const TouchRootContext: React.Context<boolean> = React.createContext<boolean>(false);

// eslint-disable-next-line import/no-default-export
export default TouchRootContext;
