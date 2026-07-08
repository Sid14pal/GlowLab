import React, { useState, useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { useCart } from "../context/CartContext";
import productsData from "../data/products.json";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";
import Modal from "../components/Modal";

export const ProductListingPage = () => {
  const { wishlist } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sorting
  const [sortOption, setSortOption] = useState("popular");

  // Filters State
  const [filters, setFilters] = useState({
    categories: [],
    skinConcerns: [],
    ingredients: [],
  });
  const [priceRange, setPriceRange] = useState(50); // Default max price

  // Page tracking
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Sync category filter from URL query if present
  useEffect(() => {
    const urlCategory = searchParams.get("category");
    if (urlCategory) {
      setFilters((prev) => ({
        ...prev,
        categories: [urlCategory],
      }));
    }
  }, [searchParams]);

  const isWishlistOnly = searchParams.get("wishlist") === "true";

  const handleFilterChange = (section, selectedList) => {
    setFilters((prev) => ({
      ...prev,
      [section]: selectedList,
    }));
    setCurrentPage(1); // Reset to first page
  };

  const handlePriceChange = (value) => {
    setPriceRange(value);
    setCurrentPage(1);
  };

  const handleClearAll = () => {
    setFilters({
      categories: [],
      skinConcerns: [],
      ingredients: [],
    });
    setPriceRange(50);
    setSearchParams({});
    setCurrentPage(1);
  };

  // Base Products Filter logic
  let filteredProducts = isWishlistOnly
    ? productsData.filter((p) => wishlist.includes(p.id))
    : [...productsData];

  // Apply Sidebar Filter Checkboxes
  if (filters.categories.length > 0) {
    filteredProducts = filteredProducts.filter((p) =>
      filters.categories.includes(p.category),
    );
  }

  if (filters.skinConcerns.length > 0) {
    filteredProducts = filteredProducts.filter((p) =>
      filters.skinConcerns.some((c) => p.skinType.includes(c)),
    );
  }

  if (filters.ingredients.length > 0) {
    filteredProducts = filteredProducts.filter((p) =>
      filters.ingredients.some((ing) => p.ingredients.includes(ing)),
    );
  }

  // Apply Price Slider Filter
  filteredProducts = filteredProducts.filter((p) => {
    const activePrice =
      p.discount > 0 ? p.price * (1 - p.discount / 100) : p.price;
    return activePrice <= priceRange;
  });

  // Apply Sort Dropdown Settings
  filteredProducts.sort((a, b) => {
    const priceA = a.discount > 0 ? a.price * (1 - a.discount / 100) : a.price;
    const priceB = b.discount > 0 ? b.price * (1 - b.discount / 100) : b.price;

    if (sortOption === "price-low") return priceA - priceB;
    if (sortOption === "price-high") return priceB - priceA;
    if (sortOption === "rating") return b.rating - a.rating;
    if (sortOption === "newest") return b.id - a.id; // Assume higher IDs are newer

    // Default: Popular (Sort by review count)
    return b.reviews - a.reviews;
  });

  // Pagination Math
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-32 pb-24 font-body min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Banner Headers */}
        <div className="text-left mb-10 space-y-2">
          <span className="text-[14px] text-secondary font-bold tracking-widest uppercase">
            {isWishlistOnly ? "Saved Items" : "Clinical Formulations"}
          </span>
          <h1 className="text-3xl md:text-4xl font-heading text-text-dark font-medium">
            {isWishlistOnly
              ? "Your Skincare Wishlist"
              : "Shop All Clinical Products"}
          </h1>
          <p className="text-xs text-muted-gray max-w-xl">
            {isWishlistOnly
              ? "Keep track of your clinical favorites. Toggle products into your active daily routing."
              : "Dermatologist-tested skincare designed with bio-compatible actives. Choose standard delivery or create a routine."}
          </p>
        </div>

        {/* Toolbar Section */}
        <div className="flex items-center justify-between border-y border-border-light py-4 mb-8">
          <div className="flex items-center space-x-4">
            {/* Mobile Filters Toggle Button */}
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden flex items-center space-x-2 border border-borders rounded-[8px] px-3.5 py-2 text-xs font-semibold hover:border-text-dark transition-all cursor-pointer bg-card-white"
            >
              <SlidersHorizontal className="w-4 h-4 text-text-dark" />
              <span>Filters</span>
            </button>
            <span className="text-xs text-muted-gray hidden sm:inline">
              Showing{" "}
              {totalItems === 0
                ? "0"
                : `${startIndex + 1}-${Math.min(startIndex + itemsPerPage, totalItems)}`}{" "}
              of {totalItems} formulations
            </span>
          </div>

          {/* Sort Menu */}
          <div className="flex items-center space-x-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-muted-gray" />
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="text-xs bg-card-white border border-borders rounded-[8px] px-3 py-2 focus:outline-none focus:border-primary text-text-dark font-medium cursor-pointer"
            >
              <option value="popular">Popular Sellers</option>
              <option value="newest">Newest Releases</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex items-start">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              priceRange={priceRange}
              onPriceChange={handlePriceChange}
              onClearAll={handleClearAll}
              totalResults={totalItems}
            />
          </div>

          {/* Products Grid Section */}
          <div className="flex-1 lg:pl-8">
            {paginatedProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <p className="text-base font-heading text-text-dark font-medium">
                  No formulations found
                </p>
                <p className="text-xs text-muted-gray max-w-sm mx-auto leading-relaxed">
                  Try adjusting your category, price range, or active ingredient
                  checkmarks to locate a product match.
                </p>
                <button
                  onClick={handleClearAll}
                  className="px-5 py-2.5 bg-secondary text-card-white rounded-[10px] text-xs font-semibold transition-all hover:bg-opacity-95 cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-1.5 mt-12 pt-6 border-t border-border-light">
                    <button
                      onClick={() =>
                        handlePageChange(Math.max(1, currentPage - 1))
                      }
                      disabled={currentPage === 1}
                      className="px-3.5 py-2 border border-borders rounded-[8px] text-xs font-semibold disabled:opacity-30 disabled:pointer-events-none hover:border-text-dark transition-all cursor-pointer"
                    >
                      Prev
                    </button>

                    {Array.from({ length: totalPages }, (_, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`w-9 h-9 flex items-center justify-center rounded-[8px] text-xs font-semibold transition-all cursor-pointer ${
                            currentPage === pageNum
                              ? "bg-secondary text-card-white border border-secondary font-bold"
                              : "bg-transparent text-text-dark border border-borders hover:border-text-dark"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      onClick={() =>
                        handlePageChange(Math.min(totalPages, currentPage + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="px-3.5 py-2 border border-borders rounded-[8px] text-xs font-semibold disabled:opacity-30 disabled:pointer-events-none hover:border-text-dark transition-all cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      <Modal
        isOpen={isMobileFiltersOpen}
        onClose={() => setIsMobileFiltersOpen(false)}
        title="Formulation Filters"
        size="md"
      >
        <FilterSidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          priceRange={priceRange}
          onPriceChange={handlePriceChange}
          onClearAll={handleClearAll}
          totalResults={totalItems}
          isMobile={true}
          onCloseMobile={() => setIsMobileFiltersOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default ProductListingPage;
