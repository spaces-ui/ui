import type { Placement, ReferenceType, UseFloatingReturn } from '@spaces-ui/floating-ui/react-dom';

export type AutoPlacementType = 'auto' | 'auto-start' | 'auto-end';

export type PlacementWithAuto = AutoPlacementType | Placement;

export type {
  VirtualElement,
  UseFloatingOptions,
  ReferenceType,
  ArrowOptions,
  UseFloatingReturn,
  Placement,
  Side,
  Alignment,
  Middleware as UseFloatingMiddleware,
  UseFloatingData,
  Strategy as FloatingPositionStrategy,
} from '@spaces-ui/floating-ui/react-dom';

export type UseFloatingRefs<RT extends ReferenceType = ReferenceType> =
  UseFloatingReturn<RT>['refs'];

export type OnPlacementChange = (nextPlacement: Placement) => void;
