import { matchCountries, toggleValue } from './matchCountries';

const OPTIONS = [
  { value: 'CY', label: 'Cyprus' },
  { value: 'GR', label: 'Greece' },
  { value: 'CI', label: "Côte d'Ivoire" },
];
const valuesOf = (list: readonly { value: string }[]): string[] => list.map((option) => option.value);

describe('matchCountries', () => {
  it('with a blank query, returns every option in order', () => {
    const result = matchCountries(OPTIONS, '  ');

    expect(valuesOf(result)).toEqual(['CY', 'GR', 'CI']);
  });

  it('with part of a name, returns only the matching country', () => {
    const result = matchCountries(OPTIONS, 'greec');

    expect(valuesOf(result)).toEqual(['GR']);
  });

  it('with an unaccented query, matches an accented name', () => {
    const result = matchCountries(OPTIONS, 'cote');

    expect(valuesOf(result)).toEqual(['CI']);
  });

  it('with a two-letter code, matches by code as well as by name', () => {
    const result = matchCountries(OPTIONS, 'cy');

    expect(valuesOf(result)).toEqual(['CY']);
  });

  it('with a longer query, ignores codes', () => {
    const result = matchCountries(OPTIONS, 'ivo');

    expect(valuesOf(result)).toEqual(['CI']);
  });
});

describe('toggleValue', () => {
  it('with an absent value, appends it', () => {
    const result = toggleValue(['CY'], 'GR');

    expect(result).toEqual(['CY', 'GR']);
  });

  it('with a present value, removes it', () => {
    const result = toggleValue(['CY', 'GR'], 'CY');

    expect(result).toEqual(['GR']);
  });
});
