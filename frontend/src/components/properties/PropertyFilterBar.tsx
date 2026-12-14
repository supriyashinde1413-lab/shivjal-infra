import { SlidersHorizontal, X } from 'lucide-react'
import { motion } from 'framer-motion'
import {
  DEFAULT_PROPERTY_FILTERS,
  type BudgetTierKey,
  type PropertyFilterCategory,
  type PropertyFilterCriteria,
  type SupportedPropertyFilters,
} from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

export interface PropertyFilterBarProps {
  supportedFilters: SupportedPropertyFilters
  criteria: PropertyFilterCriteria
  totalCount: number
  filteredCount: number
  onChange: (next: PropertyFilterCriteria) => void
  onReset: () => void
}

/** Data-driven property filter bar showing only filters supported by available property listings. */
export function PropertyFilterBar({
  supportedFilters,
  criteria,
  totalCount,
  filteredCount,
  onChange,
  onReset,
}: PropertyFilterBarProps) {
  const reducedMotion = usePrefersReducedMotion()

  const hasSecondaryFilters =
    supportedFilters.hasLocationFilter ||
    supportedFilters.hasBudgetFilter ||
    supportedFilters.hasAvailabilityFilter

  const isFiltered =
    criteria.category !== DEFAULT_PROPERTY_FILTERS.category ||
    criteria.location !== DEFAULT_PROPERTY_FILTERS.location ||
    criteria.budget !== DEFAULT_PROPERTY_FILTERS.budget ||
    criteria.availability !== DEFAULT_PROPERTY_FILTERS.availability

  const handleCategorySelect = (category: PropertyFilterCategory) => {
    onChange({ ...criteria, category })
  }

  return (
    <div className="si-property-filters" aria-label="Property Discovery Filters">
      <div className="si-property-filters__top">
        {supportedFilters.hasCategoryFilter && (
          <div className="si-filter-pills" role="tablist" aria-label="Filter Properties by Category">
            {supportedFilters.categories.map((category) => {
              const isSelected = criteria.category === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={[
                    'si-filter-pill si-filter-pill--animated',
                    isSelected ? 'si-filter-pill--active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => handleCategorySelect(category)}
                >
                  {isSelected && !reducedMotion && (
                    <motion.span
                      layoutId="si-property-category-pill"
                      className="si-filter-pill__bg"
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  <span className="si-filter-pill__label">{category}</span>
                </button>
              )
            })}
          </div>
        )}

        <div className="si-property-filters__status">
          <span className="si-property-filters__count tabular-nums">
            Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong>{' '}
            {totalCount === 1 ? 'listing' : 'listings'}
          </span>

          {isFiltered && (
            <button type="button" className="si-property-filters__reset" onClick={onReset}>
              <X size={13} aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {hasSecondaryFilters ? (
        <div className="si-property-filters__controls">
          {supportedFilters.hasLocationFilter && (
            <label className="si-filter-select-wrap">
              <span className="si-filter-select-wrap__label">Location</span>
              <select
                aria-label="Filter by Location"
                className="si-filter-select"
                value={criteria.location}
                onChange={(e) => onChange({ ...criteria, location: e.target.value })}
              >
                <option value="All">All Locations</option>
                {supportedFilters.locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>
          )}

          {supportedFilters.hasBudgetFilter && (
            <label className="si-filter-select-wrap">
              <span className="si-filter-select-wrap__label">Budget</span>
              <select
                aria-label="Filter by Budget"
                className="si-filter-select"
                value={criteria.budget}
                onChange={(e) =>
                  onChange({ ...criteria, budget: e.target.value as BudgetTierKey })
                }
              >
                <option value="all">All Budgets</option>
                {supportedFilters.budgetTiers.map((tier) => (
                  <option key={tier.key} value={tier.key}>
                    {tier.label}
                  </option>
                ))}
              </select>
            </label>
          )}

          {supportedFilters.hasAvailabilityFilter && (
            <label className="si-filter-select-wrap">
              <span className="si-filter-select-wrap__label">Availability</span>
              <select
                aria-label="Filter by Availability"
                className="si-filter-select"
                value={criteria.availability}
                onChange={(e) => onChange({ ...criteria, availability: e.target.value })}
              >
                <option value="All">All Availability</option>
                {supportedFilters.availabilities.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      ) : (
        <div className="si-property-filters__data-note">
          <SlidersHorizontal size={14} color="#8A6C3A" aria-hidden="true" />
          <span>
            Location, Budget, and Availability filters appear automatically once verified pricing,
            city/sector, and inventory records are published.
          </span>
        </div>
      )}
    </div>
  )
}
