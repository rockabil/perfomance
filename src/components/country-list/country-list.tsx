import { useMemo, memo } from 'react';
import type { Country } from '../../types';
import { VirtualizedCountryList } from '../virtualized-country-list/virtualized-country-list';
import { CountryCard } from '../country-card/country-card';
import { getPopulationForYear, createYearDataMap } from '../../utils/data-transformers';

import styles from './country-list.module.css';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
  onYearChange: (year: number) => void;
};

export const CountryList = memo(function CountryList({
  countries,
  searchQuery,
  selectedColumns,
  selectedRegion,
  selectedYear,
  sortField,
  sortOrder,
}: CountryListProps) {
  const filteredAndSortedCountries = useMemo(() => {
    return countries
      .filter((c) => {
        const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRegion = !selectedRegion || c.data.some((d) => d.region === selectedRegion);
        return matchesSearch && matchesRegion;
      })
      .sort((a, b) => {
        if (sortField === 'name') {
          return sortOrder === 'asc' 
            ? a.id.localeCompare(b.id) 
            : b.id.localeCompare(a.id);
        } else {
          const popA = getPopulationForYear(createYearDataMap(a.data), selectedYear) || 0;
          const popB = getPopulationForYear(createYearDataMap(b.data), selectedYear) || 0;
          return sortOrder === 'asc' ? popA - popB : popB - popA;
        }
      });
  }, [countries, searchQuery, selectedRegion, selectedYear, sortField, sortOrder]);
  
  const shouldVirtualize = filteredAndSortedCountries.length > 30;
  
  return (
    <div className={styles.countryList}>
      {shouldVirtualize ? (
        <VirtualizedCountryList
          countries={filteredAndSortedCountries}
          selectedYear={selectedYear}
          selectedColumns={selectedColumns}
        />
      ) : (
        <>
          {filteredAndSortedCountries.map((country) => (
            <CountryCard
              key={country.id}
              country={country}
              selectedYear={selectedYear}
              selectedColumns={selectedColumns}
            />
          ))}
        </>
      )}
    </div>
  );
});
