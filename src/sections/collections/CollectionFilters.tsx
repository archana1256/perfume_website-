"use client";

export const collectionFilters = [
  "All Collections",
  "Floral",
  "Woody",
  "Fresh",
  "Oriental",
  "Limited Edition",
] as const;

export type CollectionFilter =
  (typeof collectionFilters)[number];

interface CollectionFiltersProps {
  activeFilter: CollectionFilter;
  onFilterChange: (filter: CollectionFilter) => void;
}

export default function CollectionFilters({
  activeFilter,
  onFilterChange,
}: CollectionFiltersProps) {
  return (
    <div
      className="roselle-collection-filters"
      aria-label="Filter fragrances"
    >
      {collectionFilters.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={activeFilter === filter}
          onClick={() => onFilterChange(filter)}
          className={`roselle-collection-filter ${
            activeFilter === filter ? "is-active" : ""
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}