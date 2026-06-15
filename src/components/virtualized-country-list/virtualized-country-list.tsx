import { memo, useMemo } from 'react';
import {FixedSizeList as List, type ListChildComponentProps } from 'react-window';
import { CountryCard } from '../country-card/country-card';
import type { Country } from '../../types';

type VirtualizedCountryListProps = {
  countries: Country[];
  selectedYear: number;
  selectedColumns: string[];
};

type ItemData = {
  countries: Country[];
  selectedYear: number;
  selectedColumns: string[];
};

const Row = memo(({ index, style, data }: ListChildComponentProps<ItemData>) => {
  const { countries, selectedYear, selectedColumns } = data;
  const country = countries[index];
  return (
    <div style={style}>
      <CountryCard
        country={country}
        selectedYear={selectedYear}
        selectedColumns={selectedColumns}
      />
    </div>
  );
});

export const VirtualizedCountryList = memo(function VirtualizedCountryList({
  countries,
  selectedYear,
  selectedColumns,
}: VirtualizedCountryListProps) {
  const itemData = useMemo(
    () => ({ countries, selectedYear, selectedColumns }),
    [countries, selectedYear, selectedColumns]
  );
  return (
    <List
      height={600}
      itemCount={countries.length}
      itemSize={150}
      width="100%"
      itemData={itemData}
    >
      {Row}
    </List>
  );
});