import type * as React from 'react';
import type { SnackbarProps } from '../../components/Snackbar/Snackbar';
import type { HasDataAttribute, PartialFields, RequiredFields } from '../../types';

export type SnackbarsMap = Record<string, SnackbarItem[]>;

export type SnackbarData = RequiredFields<Omit<SnackbarProps, 'offsetY'>, 'id' | 'placement'>;

export namespace CustomSnackbar {
  export type Props<AdditionalProps extends object = object> = AdditionalProps &
    Pick<SnackbarApi.OpenReturn, 'close' | 'update'> & {
      id: string;
      snackbarProps: SnackbarData;
    };

  export type Payload<AdditionalProps extends object = object> = {
    id?: string | undefined;
    component: React.ComponentType<Props<AdditionalProps>>;
    baseProps?: SnackbarApi.OpenProps | undefined;
    additionalProps?: AdditionalProps | undefined;
  };
}

export namespace SnackbarApi {
  export type OpenProps = PartialFields<Omit<SnackbarProps, 'open' | 'offsetY'>, 'onClosed'> &
    HasDataAttribute;

  export type UpdateProps = Omit<OpenProps, 'id' | 'placement'>;

  export type OpenReturn = {
    id: string;
    close: () => void;
    update: (props: UpdateProps) => void;
    onClose: <R>(resolve?: () => R, reject?: VoidFunction) => Promise<R>;
  };

  export type QueueStrategy = 'queue' | 'shift';

  export type OffsetY = number | string;

  export interface Api {
    /**
     * Opens a snackbar. Accepts a config
     */
    open: (config: OpenProps) => OpenReturn;
    /**
     * Opens a custom snackbar.
     */
    openCustom: <AdditionalProps extends object = object>(
      config:
        | CustomSnackbar.Payload<AdditionalProps>
        | React.ComponentType<CustomSnackbar.Props<AdditionalProps>>,
    ) => OpenReturn;
    /**
     * Updates the snackbar props. Any prop except 'id' and 'placement' can be changed.
     */
    update: (id: string, config: UpdateProps) => void;
    /**
     * Closes a snackbar by id.
     */
    close: (id: string) => void;
    /**
     * Closes all snackbars.
     */
    closeAll: () => void;
    /**
     * Changes the maximum number of snackbars open at once.
     */
    setLimit: (count: number) => void;
    /**
     * Changes the snackbar queue overflow behavior.
     */
    setQueueStrategy: (behavior: QueueStrategy) => void;
    /**
     * Changes the top offset of the snackbar container.
     */
    setOffsetYStart: (offset: OffsetY) => void;
    /**
     * Changes the bottom offset of the snackbar container.
     */
    setOffsetYEnd: (offset: OffsetY) => void;
    /**
     * Changes the z-index of the snackbar container.
     */
    setZIndex: (zIndex: number | string) => void;
  }
}

export namespace UseSnackbar {
  export interface Props {
    /**
     * Maximum number of snackbars open at one `placement`
     */
    limit?: number | undefined;
    /**
     * Snackbar queue overflow behavior:
     * - `"queue"` - snackbars do not open until there is room for them.
     * - `"shift"` - snackbars force older snackbars to close to make room. The default.
     */
    queueStrategy?: SnackbarApi.QueueStrategy | undefined;
    /**
     * Vertical top offset of the snackbar container. Useful when the page uses the `FixedLayout` component.
     */
    offsetYStart?: SnackbarApi.OffsetY | undefined;
    /**
     * Vertical bottom offset of the snackbar container. Useful when the page uses the `FixedLayout` component.
     */
    offsetYEnd?: SnackbarApi.OffsetY | undefined;
    /**
     * Sets the `z-index` style on the snackbar container.
     */
    zIndex?: number | string | undefined;
  }

  export type Return = [SnackbarApi.Api, React.ReactElement | null];
}

export type SnackbarItem = Pick<SnackbarApi.OpenReturn, 'close' | 'update'> & {
  id: string;
  component: React.ComponentType<any>;
  additionalProps?: any | undefined;
  snackbarProps: SnackbarData;
};

export type CommonOnOpenPayload = Pick<SnackbarApi.OpenReturn, 'close' | 'update'> & {
  id: string;
  component: React.ComponentType<CustomSnackbar.Props<any>>;
  snackbarProps?: SnackbarApi.OpenProps | undefined;
  additionalProps?: any | undefined;
};

export { type SnackbarPlacement } from '../../components/Snackbar/types';
export { SnackbarProps };
