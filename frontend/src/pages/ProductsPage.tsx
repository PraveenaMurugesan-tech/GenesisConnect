import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Filter,
  Search,
  ArrowRight,
  X,
  RefreshCw,
} from "lucide-react";
import { Container } from "../components/common/Container";
import { SectionHeader } from "../components/common/SectionHeader";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { ProductCard } from "../components/products/ProductCard";
import { fetchProducts } from "../services/productService";
import { Product, PRODUCT_CATEGORIES } from "../types";

export const ProductsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categoryOptions = ["All Categories", ...PRODUCT_CATEGORIES];

  // Debounce search query to prevent redundant API calls while typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 250);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Load products from FastAPI backend
  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchProducts({
        category: selectedCategory === "All Categories" ? undefined : selectedCategory,
        search: debouncedSearch.trim() || undefined,
      });
      setProducts(data);
      // Track total active products count
      if (selectedCategory === "All Categories" && !debouncedSearch.trim()) {
        setTotalCount(data.length);
      }
    } catch (err: any) {
      console.error("Failed to load products from API:", err);
      const message =
        err.response?.data?.detail ||
        err.message ||
        "Unable to connect to GenesisConnect Product API. Please verify backend server connectivity.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, debouncedSearch]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleResetFilters = () => {
    setSelectedCategory("All Categories");
    setSearchQuery("");
  };

  const handleReload = () => {
    loadProducts();
  };

  const hasActiveFilters = selectedCategory !== "All Categories" || searchQuery.trim() !== "";

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="py-12 sm:py-16 bg-[#f7f8fa] border-b border-[#d8dee6]">
        <Container size="lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6b7280] mb-6">
            <Link to="/" className="hover:text-[#111827] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
            <span className="text-[#111827] font-semibold">Products</span>
          </nav>

          <SectionHeader
            badge="Equipment Catalogue"
            title="Industrial Power Equipment & Systems"
            subtitle="Explore the Genesis product portfolio engineered for manufacturing, medical imaging, data centers, and critical commercial facilities."
            className="mb-0"
          />
        </Container>
      </section>

      {/* Main Catalogue Section */}
      <section className="py-12 sm:py-16">
        <Container size="lg" className="space-y-10">
          {/* Filter & Search Toolbar */}
          <div className="bg-[#f7f8fa] rounded-[4px] border border-[#d8dee6] p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
              {/* Search Input */}
              <div className="relative flex-1 max-w-md">
                <label htmlFor="product-search-input" className="sr-only">
                  Search equipment catalog
                </label>
                <Search className="w-4 h-4 text-[#6b7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="product-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by model, technology, or application..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-[4px] text-sm bg-white border border-[#d8dee6] text-[#111827] placeholder:text-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#0f2137] focus:border-transparent transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search input"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6b7280] hover:text-[#111827] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Results Counter & Reset */}
              <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-[#4b5563]" aria-live="polite">
                <span>
                  Showing <strong className="text-[#111827]">{products.length}</strong>{" "}
                  {totalCount > 0 ? `of ${totalCount}` : ""} products
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-[#0f2137] hover:underline font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f2137] rounded-[2px]"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </div>

            {/* Category Tabs */}
            <div
              className="border-t border-[#d8dee6] pt-4 flex flex-wrap items-center gap-2"
              role="region"
              aria-label="Product category filter tabs"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4b5563] mr-2">
                <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Category:</span>
              </div>

              {categoryOptions.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-[4px] text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f2137] ${
                    selectedCategory === category
                      ? "bg-[#0f2137] text-white font-semibold"
                      : "bg-white text-[#4b5563] border border-[#d8dee6] hover:border-[#0f2137] hover:text-[#111827]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Active Filter Tags */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs border-t border-[#eef1f5]">
                <span className="text-[#6b7280] font-medium">Active filters:</span>
                {selectedCategory !== "All Categories" && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-white text-[#111827] border border-[#d8dee6] text-xs">
                    <span>Category: {selectedCategory}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("All Categories")}
                      aria-label={`Remove ${selectedCategory} category filter`}
                      className="text-[#6b7280] hover:text-[#111827]"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {searchQuery.trim() !== "" && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-white text-[#111827] border border-[#d8dee6] text-xs">
                    <span>Keyword: "{searchQuery.trim()}"</span>
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Remove search filter"
                      className="text-[#6b7280] hover:text-[#111827]"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Product Grid & State Management */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" aria-label="Loading products">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="rounded-[4px] border border-[#d8dee6] bg-white p-5 animate-pulse space-y-4"
                >
                  <div className="h-44 bg-[#eef1f5]" />
                  <div className="h-5 bg-[#eef1f5] w-3/4" />
                  <div className="space-y-2">
                    <div className="h-3.5 bg-[#f7f8fa] w-full" />
                    <div className="h-3.5 bg-[#f7f8fa] w-4/5" />
                  </div>
                  <div className="flex gap-2 pt-3">
                    <div className="h-8 bg-[#eef1f5] flex-1" />
                    <div className="h-8 bg-[#eef1f5] flex-1" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <EmptyState
              title="Unable to connect to product service"
              description={error}
              action={
                <Button
                  variant="editorial"
                  size="sm"
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                  onClick={handleReload}
                >
                  Retry Connection
                </Button>
              }
            />
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No products found."
              description="No active equipment matches your current search criteria or category filter."
              action={
                <Button variant="editorialOutline" size="sm" onClick={handleResetFilters}>
                  Clear All Filters
                </Button>
              }
            />
          )}
        </Container>
      </section>

      {/* Bottom Customized Requirement & Quote CTA */}
      <section className="py-14 sm:py-16 bg-[#0f2137] text-white">
        <Container size="lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70">
                Custom Engineering Scope
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Require Non-Standard Voltage, Battery Runtime, or Dual Isolation?
              </h3>
              <p className="text-sm text-white/75">
                Genesis consults on custom electrical single-line diagrams (SLD), bespoke enclosure dimensions, and multi-unit synchronization panels.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <Link
                to="/customized-requirement"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-white hover:bg-[#f7f8fa] text-[#0f2137] font-semibold text-sm transition-colors"
              >
                <span>Customized Requirement</span>
              </Link>
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-transparent hover:bg-white/10 text-white border border-white/30 font-medium text-sm transition-colors"
              >
                <span>Request Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ProductsPage;
