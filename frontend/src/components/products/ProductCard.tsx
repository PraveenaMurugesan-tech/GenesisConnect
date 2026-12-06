import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Product } from "../../types";
import { getProductImage } from "../../data/products";
import { Button } from "../ui/Button";

export interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, featured = false }) => {
  const [imageError, setImageError] = useState(false);

  const primaryImage = getProductImage(product);
  const showImage = Boolean(primaryImage && !imageError);

  const displayShortDescription =
    product.shortDescription || product.short_description || product.description;

  const highlights =
    product.keyHighlights ||
    product.key_highlights ||
    (product.features ? product.features.slice(0, 3) : []);

  return (
    <article className="bg-white border border-[#d8dee6] rounded-[4px] flex flex-col justify-between h-full overflow-hidden group hover:border-[#0f2137] transition-colors duration-150">
      <div>
        {/* Clean White Equipment Image Stage */}
        <Link
          to={`/products/${product.slug}`}
          className="block aspect-[4/3] bg-white border-b border-[#eef1f5] flex items-center justify-center p-5 overflow-hidden"
        >
          {showImage ? (
            <img
              src={primaryImage}
              alt={`${product.name} by Genesis Power Equipments`}
              onError={() => setImageError(true)}
              className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="w-full h-full bg-[#eef1f5] flex flex-col items-center justify-center px-4 text-center space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b7280]">
                {product.category}
              </span>
              <span className="text-xs text-[#6b7280]">
                Photograph Pending
              </span>
            </div>
          )}
        </Link>

        {/* Product Copy */}
        <div className="p-5 sm:p-6 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">
              {product.category}
            </span>
            {featured && (
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0f2137]">
                Featured
              </span>
            )}
          </div>

          <h3 className="font-heading text-lg font-semibold text-[#111827] leading-snug">
            <Link
              to={`/products/${product.slug}`}
              className="hover:text-[#0f2137] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f2137] rounded-[2px]"
            >
              {product.name}
            </Link>
          </h3>

          {product.tagline && (
            <p className="text-xs font-medium text-[#6b7280] line-clamp-1">
              {product.tagline}
            </p>
          )}

          <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed line-clamp-2">
            {displayShortDescription}
          </p>

          {highlights && highlights.length > 0 && (
            <ul className="space-y-1.5 border-t border-[#eef1f5] pt-3 mt-3">
              {highlights.slice(0, 3).map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-[#4b5563]">
                  <span className="w-1 h-1 bg-[#0f2137] flex-shrink-0" aria-hidden="true" />
                  <span className="truncate">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="px-5 sm:px-6 py-4 bg-[#f7f8fa] border-t border-[#eef1f5] flex flex-col sm:flex-row gap-2">
        <Link to={`/products/${product.slug}`} className="w-full sm:w-1/2">
          <Button
            variant="editorialOutline"
            size="sm"
            fullWidth
            rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
            className="text-xs"
          >
            View Details
          </Button>
        </Link>
        <Link to={`/request-quote?product=${product.slug}`} className="w-full sm:w-1/2">
          <Button
            variant="editorial"
            size="sm"
            fullWidth
            className="text-xs"
          >
            Request Quote
          </Button>
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;
