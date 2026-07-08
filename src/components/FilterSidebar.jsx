import React from "react";
import { X, RotateCcw } from "lucide-react";
import Button from "./Button";

export const FilterSidebar = ({
  filters,
  onFilterChange,
  priceRange,
  onPriceChange,
  onClearAll,
  totalResults,
  isMobile = false,
  onCloseMobile,
}) => {
  const categories = [
    "Moisturizers",
    "Serums",
    "Cleanser",
    "Eye Care",
    "Night Cream",
    "Masks",
  ];
  const skinConcerns = ["Dry", "Oily", "Acne", "Sensitive", "Combination"];
  const activeIngredients = [
    "Vitamin C",
    "Retinol",
    "Ceramides",
    "Peptides",
    "SPF",
  ];

  const handleCheckboxChange = (section, item) => {
    const list = [...filters[section]];
    if (list.includes(item)) {
      onFilterChange(
        section,
        list.filter((x) => x !== item),
      );
    } else {
      onFilterChange(section, [...list, item]);
    }
  };

  return (
    <div
      className={`flex flex-col h-full bg-card-white font-body ${isMobile ? "p-6" : "w-64 pr-6 border-r border-border-light"}`}
    >
      {/* Mobile Header */}
      {isMobile && (
        <div className="flex items-center justify-between pb-4 border-b border-border-light mb-6">
          <h2 className="text-lg font-heading font-medium tracking-wide text-text-dark">
            Filters
          </h2>
          <button
            onClick={onCloseMobile}
            className="p-1.5 rounded-full hover:bg-bg-light text-muted-gray hover:text-text-dark transition-colors cursor-pointer"
            aria-label="Close filters panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Desktop Header */}
      {!isMobile && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-heading font-medium text-text-dark">
            Filters
          </h2>
          {(filters.categories.length > 0 ||
            filters.skinConcerns.length > 0 ||
            filters.ingredients.length > 0 ||
            priceRange < 50) && (
            <button
              onClick={onClearAll}
              className="text-xs text-muted-gray hover:text-primary transition-colors flex items-center space-x-1 cursor-pointer font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-6 scrollbar-thin">
        {/* Categories */}
        <div>
          <h3 className="text-xs font-semibold text-text-dark uppercase tracking-wider mb-3">
            Category
          </h3>
          <div className="space-y-2">
            {categories.map((cat) => {
              const isChecked = filters.categories.includes(cat);
              return (
                <label
                  key={cat}
                  className="flex items-center text-sm text-muted-gray hover:text-text-dark transition-colors cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleCheckboxChange("categories", cat)}
                    className="w-4 h-4 rounded-[4px] border-borders text-primary focus:ring-primary mr-3 accent-primary"
                  />
                  <span
                    className={isChecked ? "text-text-dark font-medium" : ""}
                  >
                    {cat}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Price Slider */}
        <div className="pt-4 border-t border-border-light">
          <div className="flex justify-between items-baseline mb-3">
            <h3 className="text-xs font-semibold text-text-dark uppercase tracking-wider">
              Max Price
            </h3>
            <span className="text-sm font-semibold text-secondary font-body">
              ${priceRange}
            </span>
          </div>
          <input
            type="range"
            min="15"
            max="50"
            step="1"
            value={priceRange}
            onChange={(e) => onPriceChange(Number(e.target.value))}
            className="w-full h-1 bg-borders rounded-lg appearance-none cursor-pointer accent-secondary"
          />
          <div className="flex justify-between text-[15px] text-muted-gray mt-1.5 font-body">
            <span>$15</span>
            <span>$50</span>
          </div>
        </div>

        {/* Skin Concern */}
        <div className="pt-4 border-t border-border-light">
          <h3 className="text-xs font-semibold text-text-dark uppercase tracking-wider mb-3">
            Skin Concern
          </h3>
          <div className="space-y-2">
            {skinConcerns.map((concern) => {
              const isChecked = filters.skinConcerns.includes(concern);
              return (
                <label
                  key={concern}
                  className="flex items-center text-sm text-muted-gray hover:text-text-dark transition-colors cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() =>
                      handleCheckboxChange("skinConcerns", concern)
                    }
                    className="w-4 h-4 rounded-[4px] border-borders text-primary focus:ring-primary mr-3 accent-primary"
                  />
                  <span
                    className={isChecked ? "text-text-dark font-medium" : ""}
                  >
                    {concern}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Key Ingredients */}
        <div className="pt-4 border-t border-border-light pb-6">
          <h3 className="text-xs font-semibold text-text-dark uppercase tracking-wider mb-3">
            Active Ingredients
          </h3>
          <div className="space-y-2">
            {activeIngredients.map((ing) => {
              const isChecked = filters.ingredients.includes(ing);
              return (
                <label
                  key={ing}
                  className="flex items-center text-sm text-muted-gray hover:text-text-dark transition-colors cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleCheckboxChange("ingredients", ing)}
                    className="w-4 h-4 rounded-[4px] border-borders text-primary focus:ring-primary mr-3 accent-primary"
                  />
                  <span
                    className={isChecked ? "text-text-dark font-medium" : ""}
                  >
                    {ing}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Footer CTA */}
      {isMobile && (
        <div className="pt-4 border-t border-border-light mt-auto">
          <Button
            variant="secondary"
            size="md"
            className="w-full"
            onClick={onCloseMobile}
          >
            Show {totalResults} Results
          </Button>
          <button
            onClick={() => {
              onClearAll();
              onCloseMobile();
            }}
            className="w-full text-center mt-3 text-xs font-semibold text-muted-gray hover:text-text-dark transition-colors cursor-pointer"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;
