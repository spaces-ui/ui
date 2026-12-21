import { describe, expect, it } from 'vitest';
import { defaultFilterFn } from './select';

describe(defaultFilterFn, () => {
  it('filters one word', () => {
    expect(defaultFilterFn('kyi', { label: 'Kyiv' })).toBeTruthy();
  });

  it('filters several words', () => {
    expect(defaultFilterFn('monk', { label: 'Arctic Monkeys' })).toBeTruthy();
  });

  it('filters dashed words', () => {
    expect(defaultFilterFn('malo', { label: 'Saint-Malo' })).toBeTruthy();
  });

  it('ignores quotes', () => {
    expect(defaultFilterFn('malo', { label: 'Saint-"Malo"' })).toBeTruthy();
  });

  it('ignores braces', () => {
    expect(defaultFilterFn('brit', { label: 'Saint-Malo (Brittany)' })).toBeTruthy();
  });

  it('search from the middle of sentence', () => {
    expect(
      defaultFilterFn('name must n', { label: 'The band whose name must not be named' }),
    ).toBeTruthy();
    expect(
      defaultFilterFn('must not be na', {
        label: 'The band whose name must not be named',
      }),
    ).toBeTruthy();
    expect(defaultFilterFn('name must n', { label: 'ust ot e amed' })).toBeFalsy();
  });

  it('skips matches in the middle', () => {
    expect(defaultFilterFn('alo', { label: 'Saint-Malo' })).toBeFalsy();
  });

  it('skips irrelevant options', () => {
    expect(defaultFilterFn('Kyi', { label: 'Saint-Malo' })).toBeFalsy();
  });

  it('accepts custom getOptionLabel', () => {
    expect(
      defaultFilterFn('gog', { description: 'Gogol' }, (option) => option.description),
    ).toBeTruthy();
  });
});
