import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, AlertCircle, Sliders, RefreshCw } from "lucide-react";
import { Container } from "../components/common/Container";
import { Button } from "../components/ui/Button";
import { fetchProductBySlug } from "../services/productService";
import { Product } from "../types";
import {
  ProductGallery,
  ProductSummary,
  ProductFeatures,
  ProductSpecifications,
  ProductDatasheet,
  ProductActions,
} from "../components/products";

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [notFound, setNotFound] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadProduct = useCallback(async () => {
    if (!slug) {
      setNotFound(true);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    setNotFound(false);

    try {
      const data = await fetchProductBySlug(slug);
      if (!data) {
        setNotFound(true);
      } else {
        setProduct(data);
      }
    } catch (err: any) {
      console.error(`Failed to load product '${slug}':`, err);
      const message =
        err.response?.data?.detail ||
        err.message ||
        "Unable to fetch product specifications from the GenesisConnect API.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  // Loading skeleton state
  if (isLoading) {
    return (
      <div className="py-10 sm:py-14 bg-white">
        <Container size="lg">
          <div className="h-4 bg-[#eef1f5] w-48 mb-6 animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="h-64 bg-[#eef1f5] rounded-[4px] animate-pulse" />
              <div className="h-48 bg-[#eef1f5] rounded-[4px] animate-pulse" />
              <div className="h-48 bg-[#eef1f5] rounded-[4px] animate-pulse" />
            </div>
            <div className="lg:col-span-4">
              <div className="h-96 bg-[#eef1f5] rounded-[4px] animate-pulse" />
            </div>
          </div>
        </Container>
      </div>
    );
  }

  // Network / server error state
  if (error) {
    return (
      <div className="py-16 sm:py-24 bg-white">
        <Container size="md">
          <div className="bg-white rounded-[4px] border border-[#b91c1c]/40 p-8 sm:p-12 text-center space-y-6">
            <div className="w-14 h-14 rounded-[4px] bg-[#fef2f2] border border-[#b91c1c]/20 flex items-center justify-center text-[#b91c1c] mx-auto">
              <AlertCircle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                Connection Error
              </h1>
              <p className="text-sm text-[#4b5563] max-w-md mx-auto leading-relaxed">
                {error}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="editorial"
                size="md"
                leftIcon={<RefreshCw className="w-4 h-4" />}
                onClick={loadProduct}
              >
                Retry Request
              </Button>
              <Link to="/products">
                <Button variant="editorialOutline" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Back to Catalog
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  // Handle invalid product or missing slug 404 state
  if (notFound || !product) {
    return (
      <div className="py-16 sm:py-24 bg-white">
        <Container size="md">
          <div className="bg-white rounded-[4px] border border-[#d8dee6] p-8 sm:p-12 text-center space-y-6">
            <div className="w-14 h-14 rounded-[4px] bg-[#f7f8fa] border border-[#d8dee6] flex items-center justify-center text-[#0f2137] mx-auto">
              <AlertCircle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                Equipment Model Not Found
              </h1>
              <p className="text-sm text-[#4b5563] max-w-md mx-auto leading-relaxed">
                The product reference <code className="font-mono bg-[#f7f8fa] px-1.5 py-0.5 border border-[#d8dee6] text-[#111827] text-xs">/products/{slug || "unknown"}</code> could not be located in the Genesis Power Equipments catalogue.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link to="/products">
                <Button variant="editorial" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Back to Equipment Catalog
                </Button>
              </Link>
              <Link to="/customized-requirement">
                <Button variant="editorialOutline" size="md" leftIcon={<Sliders className="w-4 h-4" />}>
                  Submit Custom Requirement
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-14 bg-white">
      <Container size="lg">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6b7280] mb-8 pb-4 border-b border-[#d8dee6]">
          <Link to="/" className="hover:text-[#111827] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
          <Link to="/products" className="hover:text-[#111827] transition-colors">Products</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
          <span className="text-[#111827] font-semibold truncate max-w-xs sm:max-w-md">
            {product.name}
          </span>
        </nav>

        {/* Product Overview Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Header, Title, Tagline & Applications */}
            <ProductSummary product={product} />

            {/* Clean Equipment Photo Stage */}
            <ProductGallery product={product} />

            {/* Key Engineering Features */}
            <ProductFeatures features={product.features || []} productName={product.name} />

            {/* Technical Specifications */}
            <ProductSpecifications specifications={product.specifications || []} />

            {/* Datasheet Section */}
            <ProductDatasheet
              slug={product.slug}
              datasheet={product.datasheet || product.datasheet_url}
              productName={product.name}
            />

            {/* Back to Products Navigation Link */}
            <div className="pt-4 border-t border-[#d8dee6]">
              <Link to="/products">
                <Button variant="editorialOutline" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Back to All Products
                </Button>
              </Link>
            </div>
          </div>

          {/* Sticky Sidebar Action Column */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <ProductActions productSlug={product.slug} productName={product.name} />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ProductDetailPage;
