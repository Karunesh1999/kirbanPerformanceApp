import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  CheckCircle2,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wrench,
  ExternalLink,
} from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { PriceDisplay } from '../../components/common/PriceDisplay';
import { QuantitySelector } from '../../components/common/QuantitySelector';
import { PrimaryButton, SecondaryButton } from '../../components/common/Buttons';
import { SectionHeader } from '../../components/common/SectionHeader';
import { ProductCard } from '../../components/product/ProductCard';
import { EmptyState, LoadingSkeleton } from '../../components/common/StateViews';
import { catalogService } from '../../services/catalogService';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useSearchStore } from '../../store/useSearchStore';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const isWishlisted = useWishlistStore((s) =>
    slug ? s.items.some((p) => p.slug === slug || p.id === slug) : false
  );
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const addRecentlyViewed = useSearchStore((s) => s.addRecentlyViewed);

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => catalogService.getProductBySlug(slug ?? ''),
    enabled: Boolean(slug),
  });

  const { data: related = [] } = useQuery({
    queryKey: ['related', product?.id],
    queryFn: () => catalogService.getRelatedProducts(product!),
    enabled: Boolean(product),
  });

  useEffect(() => {
    setActiveImg(0);
    setQty(1);
    if (product) {
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  if (isLoading) {
    return (
      <MainLayout title="Product Details" showBack>
        <div className="p-4">
          <LoadingSkeleton count={2} />
        </div>
      </MainLayout>
    );
  }

  if (!product) {
    return (
      <MainLayout title="Product Not Found" showBack>
        <div className="p-4">
          <EmptyState
            title="Product Not Found"
            description="This part could not be found in the current catalog."
            actionLabel="Back to Shop"
            onAction={() => navigate('/shop')}
          />
        </div>
      </MainLayout>
    );
  }

  const handleAddToCart = () => {
    addItem(product, qty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleBuyNow = () => {
    addItem(product, qty);
    navigate('/cart');
  };

  return (
    <MainLayout title={product.categoryName} showBack hideBottomNav>
      <div className="space-y-5 pb-28">
        {/* 1-2. Product Image Gallery */}
        <div className="bg-white border-b border-[#E7E7E7]">
          <div className="relative mx-auto aspect-square max-h-[360px] w-full bg-white p-6">
            {product.images[activeImg] ? (
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#F8F8F8] text-sm text-[#707070]">
                No Image Available
              </div>
            )}
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E7E7] bg-white shadow-xs"
            >
              <Heart
                className={`h-5 w-5 ${
                  isWishlisted ? 'fill-[#C9232D] text-[#C9232D]' : 'text-[#707070]'
                }`}
              />
            </button>
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center justify-center gap-2 pb-4">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={`h-12 w-12 overflow-hidden rounded-xl border p-1 transition-all ${
                    i === activeImg
                      ? 'border-[#C9232D] ring-1 ring-[#C9232D]'
                      : 'border-[#E7E7E7] opacity-70'
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5 px-3.5">
          {/* 3-7. Title, Part #, Price, Availability */}
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              {product.partNumber && (
                <span className="rounded-md bg-[#F8F8F8] px-2 py-0.5 text-xs font-semibold text-[#707070]">
                  Part #{product.partNumber}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-md bg-[#27834A]/10 px-2 py-0.5 text-xs font-semibold text-[#27834A]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {product.availabilityText}
              </span>
            </div>

            <h1 className="mt-2.5 text-xl font-extrabold leading-snug text-[#202124]">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center justify-between">
              <PriceDisplay
                price={product.price}
                originalPrice={product.originalPrice}
                size="lg"
              />
              <QuantitySelector value={qty} onChange={setQty} />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <SecondaryButton onClick={handleBuyNow}>Buy Now</SecondaryButton>
              <PrimaryButton onClick={handleAddToCart}>
                <ShoppingBag className="h-4 w-4" />
                {addedFeedback ? 'Added!' : 'Add to Cart'}
              </PrimaryButton>
            </div>
          </div>

          {/* 8. Description */}
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <h2 className="text-sm font-bold text-[#202124]">Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#707070]">
              {product.description}
            </p>
            {product.sourceUrl && (
              <a
                href={product.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#C9232D] hover:underline"
              >
                View on kirbanperformance.com
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* 9. Specifications */}
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <h2 className="text-sm font-bold text-[#202124]">Specifications</h2>
            {product.specifications.length > 0 ? (
              <dl className="mt-2.5 divide-y divide-[#E7E7E7]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between py-2 text-xs"
                  >
                    <dt className="text-[#707070]">{spec.label}</dt>
                    <dd className="font-semibold text-[#202124]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-xs text-[#707070]">
                No additional specifications provided by source catalog.
              </p>
            )}
          </div>

          {/* 10. Vehicle Compatibility */}
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <h2 className="text-sm font-bold text-[#202124]">
              Vehicle Compatibility
            </h2>
            <div className="mt-2.5 space-y-2">
              {product.compatibility.map((c, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#F8F8F8] px-3 py-2 text-xs"
                >
                  <p className="font-semibold text-[#202124]">
                    {c.make} — {c.model}
                  </p>
                  <p className="text-[#707070]">Years: {c.years}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 15-17. Shipping, Warranty & Installation */}
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#C9232D]" />
              <div className="text-xs">
                <p className="font-bold text-[#202124]">Shipping Information</p>
                <p className="mt-0.5 text-[#707070]">
                  {product.shippingNotes ??
                    'Standard orders ship via USPS. Call 215-766-1611 BEFORE ordering if you require another carrier.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 border-t border-[#E7E7E7] pt-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C9232D]" />
              <div className="text-xs">
                <p className="font-bold text-[#202124]">Warranty & Returns</p>
                <p className="mt-0.5 text-[#707070]">
                  {product.warrantyNotes ??
                    'Manufacturer warranty applies where noted. Contact Customer Service for return authorization.'}
                </p>
              </div>
            </div>
            {product.installationNotes && (
              <div className="flex items-start gap-2.5 border-t border-[#E7E7E7] pt-3">
                <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#C9232D]" />
                <div className="text-xs">
                  <p className="font-bold text-[#202124]">Installation Notes</p>
                  <p className="mt-0.5 text-[#707070]">
                    {product.installationNotes}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 18. Customer Reviews Empty State */}
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <h2 className="text-sm font-bold text-[#202124]">Customer Reviews</h2>
            <p className="mt-1.5 text-xs text-[#707070]">
              No verified customer reviews are published for this part yet.
            </p>
          </div>

          {/* 19. Related Products */}
          {related.length > 0 && (
            <section>
              <SectionHeader title="Related Parts" />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Sticky Bottom Purchase Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E7E7E7] bg-white px-4 py-3 pb-safe">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-[#707070]">
              {qty} × ${product.price.toFixed(2)}
            </p>
            <PriceDisplay
              price={Number((product.price * qty).toFixed(2))}
              size="md"
            />
          </div>
          <PrimaryButton className="flex-1 max-w-xs" onClick={handleAddToCart}>
            <ShoppingBag className="h-4 w-4" />
            {addedFeedback ? 'Added to Cart' : 'Add to Cart'}
          </PrimaryButton>
        </div>
      </div>
    </MainLayout>
  );
};
