import { useState } from 'react';
import BirdCard from './BirdCard.jsx';
import { FILTERS } from '../data/filters.js';

/* "collection" comes from the useCollection() hook in App. */
export default function Collection({ collection, searchRef }) {
  const { filters, setFilter, clear, sortDir, setSortDir, results, visible, hasMore, loadMore } = collection;
  const [listView, setListView] = useState(false);

  return (
    <section id="explore">
      <h2>The collection</h2>
      <div className="bar">
        <input
          ref={searchRef}
          type="search"
          placeholder="Common or scientific name"
          aria-label="Search birds"
          value={filters.query}
          onChange={(event) => setFilter('query', event.target.value)}
        />
        {FILTERS.map((filter) => (
          <select
            key={filter.key}
            aria-label={filter.label}
            value={filters[filter.key]}
            onChange={(event) => setFilter(filter.key, event.target.value)}
          >
            <option value="">{filter.label}</option>
            {filter.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ))}
        <select aria-label="Sort" value={String(sortDir)} onChange={(event) => setSortDir(Number(event.target.value))}>
          <option value="1">A to Z</option>
          <option value="-1">Z to A</option>
        </select>
        <button onClick={() => setListView((value) => !value)}>{listView ? 'Grid view' : 'List view'}</button>
        <button onClick={clear}>Clear filters</button>
      </div>
      <p aria-live="polite">{results.length} species</p>
      <br />
      <div className={listView ? 'grid list' : 'grid'}>
        {visible.length ? (
          visible.map((bird) => <BirdCard key={bird.id} bird={bird} />)
        ) : (
          <p>No birds match. Try clearing a filter.</p>
        )}
      </div>
      {hasMore && (
        <button className="btn" onClick={loadMore}>
          Load more
        </button>
      )}
    </section>
  );
}
