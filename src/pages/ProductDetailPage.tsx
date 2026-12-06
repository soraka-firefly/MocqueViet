import { useEffect, useState } from 'react';
import {
  FileSpreadsheet,
  FlaskConical,
  Package,
  ShoppingBag,
} from 'lucide-react';
import { PRODUCTS } from '../data/mockSpices';
import { PageId, RFQSubmission } from '../types/spice';
import { SpiceImage } from '../components/SpiceImage';
import { RFQForm } from '../components/RFQForm';

interface ProductDetailPageProps {
  selectedProductId: string;
  onSelectProduct: (productId: string) => void;
  onNavigate: (page: PageId, productId?: string) => void;
  onRFQSubmitted?: (submission: RFQSubmission) => void;
}

export function ProductDetailPage({
  selectedProductId,
  onSelectProduct,
  onNavigate,
  onRFQSubmitted,
}: ProductDetailPageProps) {
  const product =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [rfqIntent, setRfqIntent] = useState<'rfq' | 'sample'>('rfq');

  useEffect(() => {
    setActiveImageIdx(0);
  }, [product.id]);

  const activeImage = product.gallery[activeImageIdx] ?? product.gallery[0];

  const scrollToForm = (intent: 'rfq' | 'sample') => {
    setRfqIntent(intent);
    const el = document.getElementById('rfq-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-10 flex flex-col gap-12">
      {/* Breadcrumb & Quick Product Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-semibold text-on-surface-variant"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Trang chủ
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Danh mục Xuất khẩu
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface">{product.shortName}</span>
        </nav>

        {/* Product Selector for switching between all 6 SKUs */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="pdp-product-switcher"
            className="text-xs font-semibold text-on-surface-variant whitespace-nowrap"
          >
            Chuyển mặt hàng:
          </label>
          <select
            id="pdp-product-switcher"
            value={product.id}
            onChange={(e) => onSelectProduct(e.target.value)}
            className="rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-1.5 text-xs font-semibold text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
          >
            {PRODUCTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.shortName} (HS {item.hsCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Top B2B Product Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Arch Image Gallery */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4">
            <div className="overflow-hidden rounded-t-[9999px] rounded-b-md aspect-[3/4] bg-surface-container-low">
              <SpiceImage
                src={activeImage.url}
                alt={activeImage.alt}
                fallbackLabel={product.name}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((thumb, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={thumb.caption ?? thumb.alt}
                  className={`overflow-hidden rounded-md aspect-[4/3] bg-surface-container-low transition-all cursor-pointer ${
                    isSelected
                      ? 'border-2 border-primary ring-2 ring-primary/20'
                      : 'border border-outline-variant hover:border-primary/60'
                  }`}
                >
                  <SpiceImage
                    src={thumb.url}
                    alt={thumb.alt}
                    fallbackLabel={thumb.caption}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* B2B Trade Summary & Key Metrics */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="text-secondary">
              {product.certifications.join(' · ')}
            </span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="text-primary tabular-nums">
              HS Code: {product.hsCode}
            </span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="text-on-surface-variant">
              Xuất xứ: {product.origin}
            </span>
          </div>

          <h1 className="font-display text-3xl lg:text-[40px] lg:leading-[46px] font-semibold tracking-tight text-on-surface text-balance">
            {product.name}
          </h1>

          <p className="text-base sm:text-lg leading-7 text-on-surface-variant text-pretty">
            {product.summary}
          </p>

          {/* B2B Key Trade Specs Grid (MOQ, Oil, Moisture, Lead Time) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase">
                MOQ Tối thiểu
              </span>
              <span className="text-lg font-semibold text-primary tabular-nums">
                {product.moq}
              </span>
              <span className="text-xs text-on-surface-variant tabular-nums">
                1x20ft FCL: {product.fcl20ft}
              </span>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase">
                Tinh dầu (Oil)
              </span>
              <span className="text-lg font-semibold text-primary tabular-nums">
                {product.essentialOilValue}
              </span>
              <span className="text-xs text-on-surface-variant">ISO 6571</span>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase">
                Độ ẩm (Moisture)
              </span>
              <span className="text-lg font-semibold text-secondary tabular-nums">
                {product.moistureValue}
              </span>
              <span className="text-xs text-on-surface-variant">
                Chống nấm mốc
              </span>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase">
                Giao hàng
              </span>
              <span className="text-lg font-semibold text-on-surface tabular-nums">
                {product.leadTime}
              </span>
              <span className="text-xs text-on-surface-variant">
                {product.port}
              </span>
            </div>
          </div>

          {/* Visual Oil & Moisture Bars */}
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-on-surface">
                  Hàm lượng Tinh dầu (Volatile Oil)
                </span>
                <span className="text-sm font-semibold text-primary tabular-nums">
                  {product.essentialOilValue}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container-lowest overflow-hidden border border-outline-variant">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${product.essentialOilPercent}%` }}
                />
              </div>
              <span className="text-xs text-on-surface-variant">
                {product.essentialOilComparison}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-on-surface">
                  Độ ẩm kiểm nghiệm (Moisture)
                </span>
                <span className="text-sm font-semibold text-secondary tabular-nums">
                  {product.moistureLabValue}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container-lowest overflow-hidden border border-outline-variant">
                <div
                  className="h-full bg-secondary rounded-full transition-all duration-300"
                  style={{ width: `${product.moisturePercent}%` }}
                />
              </div>
              <span className="text-xs text-on-surface-variant">
                {product.moistureComparison}
              </span>
            </div>
          </div>

          {/* Primary B2B CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollToForm('rfq')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-on-primary text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity duration-150 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
              <span>Yêu cầu Báo giá (FOB / CIF)</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToForm('sample')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-sm font-semibold whitespace-nowrap hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
            >
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              <span>Đặt Mẫu thử (Sample 500g)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Technical Specifications & Packaging Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface">
            Bảng Thông số Kỹ thuật (Technical Specifications)
          </h2>
          <div className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[480px]">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-semibold text-on-surface uppercase tracking-wider"
                  >
                    Chỉ tiêu
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-semibold text-on-surface uppercase tracking-wider"
                  >
                    Thông số cam kết
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-semibold text-on-surface uppercase tracking-wider"
                  >
                    Tiêu chuẩn
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {product.specs.map((spec) => (
                  <tr key={spec.criterion}>
                    <td className="px-5 py-3.5 text-[15px] text-on-surface font-medium">
                      {spec.criterion}
                    </td>
                    <td
                      className={`px-5 py-3.5 text-[15px] tabular-nums ${
                        spec.highlight
                          ? 'text-secondary font-semibold'
                          : 'text-on-surface'
                      }`}
                    >
                      {spec.value}
                    </td>
                    <td className="px-5 py-3.5 text-[15px] text-on-surface-variant">
                      {spec.standard}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Packaging & Container Loadability */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface">
            Quy cách Đóng gói &amp; Container
          </h2>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5">
            {product.packaging.map((pack) => (
              <div key={pack.title} className="flex items-start gap-3">
                {pack.icon === 'package' ? (
                  <Package
                    className="w-5 h-5 text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <ShoppingBag
                    className="w-5 h-5 text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <div>
                  <h3 className="text-[15px] font-semibold text-on-surface">
                    {pack.title}
                  </h3>
                  <p className="text-[13px] leading-5 text-on-surface-variant">
                    {pack.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-outline-variant grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low rounded-md p-3.5">
                <span className="text-[11px] font-semibold text-on-surface-variant block">
                  Container 20ft FCL
                </span>
                <span className="text-base font-semibold text-on-surface tabular-nums">
                  {product.fcl20ft}
                </span>
              </div>
              <div className="bg-surface-container-low rounded-md p-3.5">
                <span className="text-[11px] font-semibold text-on-surface-variant block">
                  Container 40ft HC
                </span>
                <span className="text-base font-semibold text-on-surface tabular-nums">
                  {product.fcl40hc}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-1.5 text-[13px] leading-5 text-on-surface-variant">
              <span>
                • Chứng từ xuất khẩu: Invoice, Packing List, B/L, C/O Form
                E/D/EUR.1, Phytosanitary, CoA.
              </span>
              <span>
                • Thanh toán: T/T 30/70 hoặc Irrevocable L/C at sight.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Request for Quotation (RFQ) Form */}
      <section
        id="rfq-form"
        className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              Báo giá Trực tiếp Nhà máy
            </span>
            <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface text-balance">
              Gửi Yêu cầu Báo giá (RFQ)
            </h2>
            <p className="text-[15px] leading-6 text-on-surface-variant text-pretty">
              Điền thông tin cảng đích và sản lượng dự kiến. Chuyên viên Xuất
              khẩu sẽ gửi bảng báo giá FOB/CIF kèm bộ CoA mẫu trong vòng 24 giờ.
            </p>
            <div className="bg-surface-container-low rounded-lg p-4 flex flex-col gap-2 mt-2">
              <span className="text-xs font-semibold text-secondary">
                Hỗ trợ Mẫu thử Quốc tế
              </span>
              <span className="text-[13px] leading-5 text-on-surface-variant">
                Gửi mẫu 500g qua DHL/FedEx trong 3–5 ngày cho đối tác có nhu cầu
                kiểm nghiệm độc lập.
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <RFQForm
              variant="pdp"
              initialProductId={product.id}
              initialIntent={rfqIntent}
              onSubmitted={onRFQSubmitted}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
