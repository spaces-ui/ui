'use client';
/* eslint-disable jsdoc/require-jsdoc */

import * as React from 'react';
import type { ContentBadgeSizeType } from './types';

type ContentBadgeContextValue = {
  isSingleChild: boolean;
  size: ContentBadgeSizeType;
};

/**
 * Context for internal use.
 * @private
 */
export const ContentBadgeContext: React.Context<ContentBadgeContextValue> =
  React.createContext<ContentBadgeContextValue>({
    isSingleChild: false,
    size: 'm',
  });
