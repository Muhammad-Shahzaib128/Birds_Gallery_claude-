import { useCallback, useMemo, useState } from 'react';
import { BIRDS } from '../data/birds.js';
import { FILTERS } from '../data/filters.js';

export const PAGE_SIZE = 8;

const EMPTY_FILTERS = { query: '' };
FILTERS.forEach((filter) => {
  EMPTY_FILTERS[filter.key] = '';
});

/* Search, filter, sort and pagination state for the collection section. */
export default function useCollection() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortDir, setSortDir] = useState(1);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const setFilter = useCallback((key, value) => {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setLimit(PAGE_SIZE);
  }, []);

  const clear = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    setLimit(PAGE_SIZE);
  }, []);

  const loadMore = useCallback(() => setLimit((current) => current + PAGE_SIZE), []);

  const results = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return BIRDS.filter(
      (bird) =>
        (bird.name + ' ' + bird.sci).toLowerCase().includes(query) &&
        FILTERS.every((filter) => !filters[filter.key] || filter.test(bird, filters[filter.key]))
    ).sort((a, b) => a.name.localeCompare(b.name) * sortDir);
  }, [filters, sortDir]);

  return {
    filters,
    setFilter,
    clear,
    sortDir,
    setSortDir,
    results,
    visible: results.slice(0, limit),
    hasMore: results.length > limit,
    loadMore,
  };
}
