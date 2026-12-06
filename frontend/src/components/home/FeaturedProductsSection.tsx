import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";
import { Button } from "../ui/Button";
import { getProductImage } from "../../data/products";
import { fetchFeaturedProducts, getFeaturedProducts } from "../../services/productService";
import { Product } from "../../types";

export const FeaturedProductsSection: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(getFeaturedProducts());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let isMounted = true;
    fetchFeaturedProducts()
      .then((data) => {
        if (isMounted && data && data.length > 0) {
          setFeaturedProducts(data);
        }
      })
      .catch((err) => {
        console.warn("Featured products API fetch fell back to cached catalog:", err);
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-[#f7f8fa] border-b border-[#d8dee6]">
      <Container size="lg">
        {/* Section Header with View All action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            badge="Equipment Portfolio"
            title="Power Protection Systems"
            subtitle="Engineered for industrial manufacturing, medical diagnostic facilities, and mission-critical infrastructure."
            align="left"
            className="mb-0"
          />

          <Link to="/products" className="self-start md:self-auto flex-shrink-0">
            <Button
              variant="editorialOutline"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              View Full Catalog
            </Button>
          </Link>
        </div>

        {/* Product Catalogue Grid */}
        {isLoading && featuredProducts.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-80 bg-white border border-[#d8dee6] rounded-[4px] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => {
              const primaryImage = getProductImage(product);
              const showImage = Boolean(primaryImage && !imageErrors[product.slug]);
              const summary =
                product.shortDescription || product.short_description || product.description;

              return (
                <article
                  key={product.id}
                  className="bg-white border border-[#d8dee6] rounded-[4px] flex flex-col justify-between overflow-hidden group hover:border-[#0f2137] transition-colors duration-150"
                >
                  <div>
                    {/* Clean White Image Stage */}
                    <Link
                      to={`/products/${product.slug}`}
                      className="block aspect-[4/3] bg-white border-b border-[#eef1f5] flex items-center justify-center p-4 overflow-hidden"
                    >
                      {showImage ? (
                        <img
                          src={primaryImage}
                          alt={`${product.name} by Genesis Power Equipments`}
                          onError={() =>
                            setImageErrors((prev) => ({ ...prev, [product.slug]: true }))
                          }
                          className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#eef1f5] flex items-center justify-center px-4 text-center">
                          <span className="text-xs font-medium uppercase tracking-wider text-[#6b7280]">
                            {product.category}
                          </span>
                        </div>
                      )}
                    </Link>

                    <div className="p-5 space-y-2">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">
                        {product.category}
                      </div>
                      <h3 className="font-heading text-base font-semibold text-[#111827] leading-snug">
                        <Link
                          to={`/products/${product.slug}`}
                          className="hover:text-[#0f2137] hover:underline"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed line-clamp-2">
                        {summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#eef1f5] flex items-center justify-between text-xs font-medium">
                    <Link
                      to={`/products/${product.slug}`}
                      className="text-[#0f2137] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/request-quote?product=${product.slug}`}
                      className="text-[#4b5563] hover:text-[#111827]"
                    >
                      Request Quote
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Custom Specification Strip */}
        <div className="mt-10 pt-8 border-t border-[#d8dee6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading text-base font-semibold text-[#111827]">
              Custom Voltage Ratings, Backup Runtime, or Specialized Enclosures
            </h3>
            <p className="text-sm text-[#4b5563] mt-0.5">
              Submit your site electrical specifications and single-line diagrams for direct engineering review.
            </p>
          </div>

          <Link to="/customized-requirement" className="flex-shrink-0">
            <Button
              variant="editorial"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Submit Custom Specs
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProductsSection;
