import type * as React from 'react';
import type { ModalCardProps } from '../../components/ModalCard/types';
import type { ModalPageProps } from '../../components/ModalPage/types';
import type { ModalRootProps } from '../../components/ModalRoot/types';
import type { HasDataAttribute } from '../../types';

export type UseModalManagerProps = Omit<ModalRootProps, 'activeModal' | 'children'> & {
  saveHistory?: boolean | undefined;
};

export type OpenModalPageProps = Omit<ModalPageProps, 'open' | 'keepMounted'> & HasDataAttribute;

export type OpenModalCardProps = Omit<ModalCardProps, 'open' | 'keepMounted'> & HasDataAttribute;

export type CustomModalPageItem = Pick<OpenPageReturn, 'update' | 'close'> & {
  type: 'page';
  id: string;
  component: React.ComponentType<any>;
  additionalProps?: any | undefined;
  modalProps?: OpenModalPageProps | undefined;
};

export type CustomModalCardItem = Pick<OpenCardReturn, 'update' | 'close'> & {
  type: 'card';
  id: string;
  component: React.ComponentType<any>;
  additionalProps?: any | undefined;
  modalProps?: OpenModalCardProps | undefined;
};

export type ModalManagerItem = (CustomModalPageItem | CustomModalCardItem) & {
  finishClose?: (() => VoidFunction | undefined) | undefined;
  instanceKey?: string | undefined;
  userCallbacks?: Pick<OpenModalPageProps, 'onClose' | 'onClosed'> | undefined;
};

export type OpenModalReturn<T> = {
  id: string;
  close: () => void;
  update: (props: T) => void;
  onClose: <R>(resolve?: () => R, reject?: VoidFunction) => Promise<R>;
};

type UpdateArgs =
  | [id: string, type: 'card', props: Omit<OpenModalCardProps, 'id'>]
  | [id: string, type: 'page', props: Omit<OpenModalPageProps, 'id'>];

export type OpenCardReturn = OpenModalReturn<Omit<OpenModalCardProps, 'id'>>;

export type OpenPageReturn = OpenModalReturn<Omit<OpenModalPageProps, 'id'>>;

export type CustomModalProps<
  BaseProps extends OpenModalCardProps | OpenModalPageProps,
  AdditionalProps extends object = object,
> = AdditionalProps &
  Pick<OpenModalReturn<Omit<BaseProps, 'id'>>, 'close' | 'update'> & {
    modalProps: BaseProps;
  };

export type CustomModalPayload<
  BaseProps extends OpenModalCardProps | OpenModalPageProps,
  AdditionalProps extends object = object,
> = {
  id?: string | undefined;
  component: React.ComponentType<CustomModalProps<BaseProps, AdditionalProps>>;
  baseProps?: BaseProps | undefined;
  additionalProps?: AdditionalProps | undefined;
};

/**
 * API provided by the `useModalManager` hook
 */
export type ModalManagerApi = {
  /**
   * Opens a `ModalCard`; accepts `ModalCard` props.
   * Returns an object of type `OpenModalReturn`.
   */
  openModalCard: (props: OpenModalCardProps) => OpenCardReturn;
  /**
   * Opens a `ModalPage`; accepts `ModalPage` props.
   * Returns an object of type `OpenModalReturn`.
   */
  openModalPage: (props: OpenModalPageProps) => OpenPageReturn;
  /**
   * Opens a custom modal based on `ModalCard`.
   */
  openCustomModalCard: <AdditionalProps extends object>(
    props:
      | CustomModalPayload<OpenModalCardProps, AdditionalProps>
      | React.ComponentType<CustomModalProps<OpenModalCardProps, AdditionalProps>>,
  ) => OpenCardReturn;
  /**
   * Opens a custom modal based on `ModalPage`.
   */
  openCustomModalPage: <AdditionalProps extends object>(
    props:
      | CustomModalPayload<OpenModalPageProps, AdditionalProps>
      | React.ComponentType<CustomModalProps<OpenModalPageProps, AdditionalProps>>,
  ) => OpenPageReturn;
  /**
   * Changes the props of existing modals. Accepts an `id` and the new props to override.
   */
  update: (...args: UpdateArgs) => void;
  /**
   * Closes a specific modal. Accepts the modal `id`.
   */
  close: (id: string) => void;
  /**
   * Closes all modals.
   */
  closeAll: () => void;
  /**
   * Changes the `saveHistory` flag
   */
  setSaveHistory: (saveHistory: boolean) => void;
  /**
   * Returns a snapshot of the modals state. `activeModal` is the active window id
   * or `null`, `history` is the ids of open windows in opening order, including the active one.
   * Call `getState()` again to get the current state.
   */
  getState: () => {
    readonly activeModal: string | null;
    readonly history: readonly string[];
  };
};

export type UseModalManagerReturn = [ModalManagerApi, React.ReactElement | null];
