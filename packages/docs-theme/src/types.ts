import type React from 'react';
import type { NavbarProps } from './components/Navbar/Navbar';
import type { ColorSchemeProviderProps } from './contexts';

export interface DocsThemeConfig {
  /**
   * Top banner
   */
  banner?: React.ReactElement | undefined;
  /**
   * Site writing direction
   */
  direction?: 'ltr' | 'rtl' | undefined;
  /**
   * Navigation menu
   */
  navbar?: React.ReactElement<NavbarProps> | undefined;
  /**
   * Navigation menu sections available for filtering
   */
  searchableNavbarItems?: string[] | undefined;
  /**
   * Component at the bottom of the page
   */
  footer?: React.ReactElement | undefined;
  /**
   * Component for extra buttons
   */
  extraButtons?: React.ReactElement | undefined;
  /**
   * Versioning component
   */
  versions?: React.ReactElement | undefined;
  /**
   * Show links to the next/previous pages
   */
  navigation: boolean | { next: boolean; prev: boolean };
  /**
   * Site color scheme control
   */
  colorScheme?: ColorSchemeProviderProps | undefined;
  /**
   * Site search
   */
  search?: React.ReactElement | undefined;
  /**
   * Site repository description
   */
  projectLink: `https://${string}`;
}
