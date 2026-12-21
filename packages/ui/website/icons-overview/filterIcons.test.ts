import { describe, expect, it } from 'vitest';
import type { ConfigData } from './config';
import { filterIcons } from './filterIcons';

const config = [
  {
    size: '12',
    icons: [
      { name: 'Icon12Plane', node: null },
      { name: 'Icon12Play', node: null },
    ],
  },
  {
    size: '24',
    icons: [{ name: 'Icon24ArrowDown', node: null }],
  },
] as ConfigData[];

describe('filterIcons', () => {
  it('returns the original set for an empty query', () => {
    expect(filterIcons(config, '  ')).toBe(config);
  });

  it('normalizes case and spaces', () => {
    expect(filterIcons(config, ' PLAY ')).toEqual(filterIcons(config, 'play'));
  });

  it('searches by Ukrainian synonyms, including typos', () => {
    expect(filterIcons(config, 'стрілка')).toEqual([config[1]]);
    expect(filterIcons(config, 'стрлка')).toEqual([config[1]]);
  });

  it('keeps exact matches first', () => {
    expect(filterIcons(config, 'play')).toEqual([
      { size: '12', icons: [{ name: 'Icon12Play', node: null }] },
    ]);
  });

  it('finds an icon with swapped letters in part of the name', () => {
    expect(filterIcons(config, 'plnae')[0]?.icons).toContainEqual({
      name: 'Icon12Plane',
      node: null,
    });
  });

  it('finds an icon with a missing letter', () => {
    expect(filterIcons(config, 'arowdown')).toEqual([
      { size: '24', icons: [{ name: 'Icon24ArrowDown', node: null }] },
    ]);
  });

  it('does not expand a short query to similar names', () => {
    expect(filterIcons(config, 'px')).toEqual([]);
  });
});
