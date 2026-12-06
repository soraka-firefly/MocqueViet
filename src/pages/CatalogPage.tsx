import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/mockSpices';
import { PageId, ProductCategory } from '../types/spice';
import { SpiceImage } from '../components/SpiceImage';

interface CatalogPageProps {
  onNavigate: (page: PageId, productId?: string) => void;
}

const FILTER_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả (6)' },
  { id: 'cassia', label: 'Quế Cassia' },
  { id: 'pepper', label: 'Hồ tiêu' },
  { id: 'anise_powder', label: 'Hoa Hồi & Bột' },
];

export function CatalogPage({ onNavigate }: CatalogPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>('all');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-12 flex flex-col gap-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-outline-variant pb-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">
            Danh mục Xuất khẩu B2B
          </span>
          <h1 className="font-display text-3xl lg:text-[40px] lg:leading-[46px] font-semibold tracking-tight text-on-surface text-balance">
            Gia vị &amp; Nông sản Hữu cơ Chuẩn Xuất khẩu
          </h1>
          <p className="text-[15px] leading-6 text-on-surface-variant text-pretty">
            Toàn bộ sản phẩm được cung ứng theo quy cách công nghiệp (Bulk
            25kg/50kg) hoặc đóng gói theo yêu cầu đối tác nhập khẩu. Không bán
            lẻ.
          </p>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Lọc danh mục sản phẩm"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = selectedCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(option.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* B2B Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {filteredProducts.map((product) => (
          <article
            key={product.id}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5 h-full transition-transform duration-150 hover:-translate-y-0.5"
          >
            <div className="flex flex-col gap-4">
              <div className="overflow-hidden rounded-t-[9999px] rounded-b-md aspect-[3/4] bg-surface-container-low">
                <SpiceImage
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  fallbackLabel={product.shortName}
                />
              </div>

              <header className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary uppercase tabular-nums">
                  HS {product.hsCode} · {product.moqShort}
                </span>
                <h2 className="font-headline text-xl font-medium text-on-surface">
                  {product.shortName}
                </h2>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  {product.shortSubtitle}
                </p>
              </header>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-outline-variant">
                <div>
                  <span className="text-[11px] font-semibold text-on-surface-variant block">
                    {product.essentialOilLabel}
                  </span>
                  <span className="text-base font-semibold text-primary tabular-nums">
                    {product.essentialOilValue}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-on-surface-variant block">
                    Độ ẩm tối đa
                  </span>
                  <span className="text-base font-semibold text-secondary tabular-nums">
                    {product.moistureValue}
                  </span>
                </div>
              </div>
            </div>

            <footer>
              <button
                type="button"
                onClick={() => onNavigate('detail', product.id)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity duration-150 cursor-pointer"
              >
                <span>Xem thông số &amp; Báo giá</span>
              </button>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
