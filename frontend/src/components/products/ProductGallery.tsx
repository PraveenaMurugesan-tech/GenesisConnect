import React, { useState } from "react";
import { Product } from "../../types";
import { getProductImage } from "../../data/products";

export interface ProductGalleryProps {
  product: Product;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ product }) => {
  const primaryMappedImage = getProductImage(product);
  const imagesList = primaryMappedImage
    ? [primaryMappedImage]
    : product.images && product.images.length > 0 && !product.images[0].endsWith(".svg")
    ? product.images
    : product.image && !product.image.endsWith(".svg")
    ? [product.image]
    : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const handleImageError = (index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
  };

  const activeImage = imagesList[activeIndex];
  const hasValidActiveImage = Boolean(activeImage && !imageErrors[activeIndex]);

  return (
    <div className="space-y-4">
      {hasValidActiveImage ? (
        <figure className="bg-white border border-[#d8dee6] rounded-[4px] overflow-hidden">
          <div className="w-full min-h-[260px] sm:min-h-[340px] max-h-[440px] flex items-center justify-center p-6 sm:p-8 bg-white">
            <img
              src={activeImage}
              alt={`${product.name} by Genesis Power Equipments`}
              onError={() => handleImageError(activeIndex)}
              className="max-h-[300px] sm:max-h-[380px] max-w-full object-contain"
            />
          </div>
          <figcaption className="px-5 py-3 bg-[#f7f8fa] border-t border-[#eef1f5] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b7280]">
            <span className="font-semibold text-[#111827]">{product.name}</span>
            <span>Category: {product.category}</span>
          </figcaption>
        </figure>
      ) : (
        <div className="bg-[#eef1f5] border border-[#d8dee6] rounded-[4px] p-8 sm:p-10 min-h-[240px] flex flex-col justify-between">
          <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6b7280]">
            {product.category}
          </div>
          <div className="py-6 space-y-1.5">
            <h3 className="font-heading text-xl font-semibold text-[#111827]">
              {product.name}
            </h3>
            <p className="text-sm text-[#4b5563]">
              Equipment photograph pending. Technical specifications and engineering details are listed below.
            </p>
          </div>
          <div className="pt-3 border-t border-[#d8dee6] text-xs text-[#6b7280]">
            Model Reference: {product.slug}
          </div>
        </div>
      )}

      {/* Multiple Images Thumbnail Strip (if multiple images exist) */}
      {imagesList.length > 1 && (
        <div
          className="flex items-center gap-3 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Product image gallery thumbnails"
        >
          {imagesList.map((img, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-label={`View image ${idx + 1} of ${imagesList.length}`}
              aria-selected={activeIndex === idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative w-20 h-16 rounded-[4px] border overflow-hidden flex-shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f2137] ${
                activeIndex === idx
                  ? "border-[#0f2137] ring-1 ring-[#0f2137]"
                  : "border-[#d8dee6] hover:border-[#6b7280] opacity-75"
              }`}
            >
              {!imageErrors[idx] ? (
                <img
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  onError={() => handleImageError(idx)}
                  className="w-full h-full object-contain bg-white p-1"
                />
              ) : (
                <div className="w-full h-full bg-[#eef1f5] flex items-center justify-center text-[#6b7280] text-[10px]">
                  View {idx + 1}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
