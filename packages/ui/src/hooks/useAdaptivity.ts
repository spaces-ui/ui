import * as React from 'react';
import {
  AdaptivityContext,
  type AdaptivityProps,
} from '../components/AdaptivityProvider/AdaptivityContext';

export type { AdaptivityProps };

/**
 * A context hook that returns the props passed to `AdaptivityProvider`.
 */
export const useAdaptivity = (): AdaptivityProps => {
  return React.useContext(AdaptivityContext);
};
