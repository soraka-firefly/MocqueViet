import { ArrowRight, BadgeCheck, Factory, Package } from 'lucide-react';
import {
  HOME_SOURCING_CARDS,
  HOME_SPECS_ROWS,
  STITCH_IMAGES,
} from '../data/mockSpices';
import { PageId } from '../types/spice';
import { SpiceImage } from '../components/SpiceImage';

interface HomePageProps {
  onNavigate: (
    page: PageId,
    productId?: string,
    intent?: 'rfq' | 'sample' | 'audit'
  ) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="flex flex-col">
      {/* Hero Storytelling Section */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-secondary">
              <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>USDA Organic · EU Organic · ISO 22000:2018</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] lg:leading-[62px] tracking-tight font-semibold text-on-surface text-balance">
              Từ đại ngàn Yên Bái đến chuỗi cung ứng toàn cầu
            </h1>

            <p className="text-base sm:text-lg leading-7 text-on-surface-variant max-w-prose text-pretty">
              Mộc Quế Việt trực tiếp liên kết 1.800+ hộ nông dân canh tác hữu cơ
              tại Yên Bái, Lạng Sơn và Gia Lai — cung ứng quế thanh, hồ tiêu và
              hồi đạt chuẩn tinh dầu cao, truy xuất nguồn gốc minh bạch cho nhà
              nhập khẩu B2B tại 28 quốc gia.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-on-primary text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 cursor-pointer"
              >
                <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Xem Danh mục &amp; Thông số B2B</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('factory')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-surface-container-low cursor-pointer"
              >
                <Factory className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Hồ sơ Năng lực Nhà máy</span>
              </button>
            </div>

            {/* Key Export Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-outline-variant mt-2">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-primary tabular-nums">
                  12.000+
                </span>
                <span className="text-xs sm:text-[13px] leading-5 text-on-surface-variant">
                  Tấn công suất xuất khẩu / năm
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-secondary tabular-nums">
                  ≥ 4.2%
                </span>
                <span className="text-xs sm:text-[13px] leading-5 text-on-surface-variant">
                  Hàm lượng tinh dầu Quế Yên Bái
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface tabular-nums">
                  28
                </span>
                <span className="text-xs sm:text-[13px] leading-5 text-on-surface-variant">
                  Thị trường EU, Mỹ, Nhật, UAE
                </span>
              </div>
            </div>
          </div>

          {/* Arch-shaped Hero Image */}
          <div className="lg:col-span-5">
            <div className="relative bg-surface-container-low p-4 rounded-t-[9999px] rounded-b-lg border border-outline-variant">
              <div className="overflow-hidden rounded-t-[9999px] rounded-b-md aspect-[3/4] bg-surface-container">
                <SpiceImage
                  src={STITCH_IMAGES.heroCinnamonHarvest}
                  alt="Phơi quế hữu cơ trên nong tre tại vùng núi Văn Yên, Yên Bái"
                  fallbackLabel="Phơi quế hữu cơ tại Văn Yên, Yên Bái"
                />
              </div>
              <div className="mt-4 px-2 pb-2 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-primary block tracking-wide">
                    VỤ THU HOẠCH XUÂN – THU
                  </span>
                  <span className="text-[13px] text-on-surface-variant">
                    Văn Yên, Yên Bái · Độ cao 750m
                  </span>
                </div>
                <span className="text-xs font-semibold text-on-surface tabular-nums">
                  21°53&apos;N
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vertical Storytelling: Vùng nguyên liệu (3 Arch Cards) */}
      <section className="bg-surface-container-low border-y border-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                Hành trình Vùng nguyên liệu
              </span>
              <h2 className="font-display text-3xl lg:text-[40px] lg:leading-[46px] font-semibold tracking-tight text-on-surface text-balance">
                Ba vùng thổ nhưỡng tạo nên hương vị nguyên bản
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sourcing')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Xem bản đồ vùng trồng &amp; Truy xuất</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {HOME_SOURCING_CARDS.map((card) => (
              <article
                key={card.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5 h-full transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="overflow-hidden rounded-t-[9999px] rounded-b-md aspect-[3/4] bg-surface-container">
                  <SpiceImage
                    src={card.imageUrl}
                    alt={card.imageAlt}
                    fallbackLabel={card.title}
                  />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <span className="text-xs font-semibold text-primary tabular-nums">
                    {card.hsCode}
                  </span>
                  <h3 className="font-headline text-2xl font-medium text-on-surface">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-on-surface-variant text-pretty">
                    {card.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-secondary">
                    {card.footerTag}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('detail', card.featuredProductId)
                    }
                    className="text-sm font-semibold text-primary hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Thông số B2B →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Essential Oil & Moisture Specs Section */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              Kiểm soát Chất lượng Phòng Lab
            </span>
            <h2 className="font-display text-3xl lg:text-[40px] lg:leading-[46px] font-semibold tracking-tight text-on-surface text-balance">
              Bảng chỉ số Tinh dầu &amp; Độ ẩm trực quan
            </h2>
            <p className="text-[15px] leading-6 text-on-surface-variant text-pretty">
              Mỗi lô hàng trước khi đóng container đều được kiểm nghiệm tại
              phòng Lab nội bộ và cấp Chứng thư Phân tích (CoA) độc lập bởi
              SGS / Eurofins.
            </p>

            {/* Visual Bar Indicators */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5 mt-2">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-on-surface">
                    Tinh dầu Quế (Volatile Oil)
                  </span>
                  <span className="text-sm font-semibold text-primary tabular-nums">
                    4.2% (Chuẩn ≥ 3.5%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: '84%' }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-on-surface">
                    Tinh dầu Hoa Hồi (Anethole)
                  </span>
                  <span className="text-sm font-semibold text-primary tabular-nums">
                    8.5% (Chuẩn ≥ 7.0%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: '90%' }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-on-surface">
                    Độ ẩm an toàn (Moisture Max)
                  </span>
                  <span className="text-sm font-semibold text-secondary tabular-nums">
                    12.5% (Giới hạn ≤ 13.5%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full"
                    style={{ width: '62%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold text-on-surface uppercase tracking-wider"
                    >
                      Mặt hàng xuất khẩu
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold text-on-surface uppercase tracking-wider"
                    >
                      HS Code
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold text-on-surface uppercase tracking-wider"
                    >
                      Tinh dầu
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold text-on-surface uppercase tracking-wider"
                    >
                      Độ ẩm
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold text-on-surface uppercase tracking-wider"
                    >
                      MOQ
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {HOME_SPECS_ROWS.map((row) => (
                    <tr
                      key={row.productId}
                      onClick={() => onNavigate('detail', row.productId)}
                      className="hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
                    >
                      <td className="px-5 py-4 text-[15px] font-semibold text-on-surface">
                        <span className="hover:text-primary transition-colors">
                          {row.name}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[15px] text-on-surface-variant tabular-nums">
                        {row.hsCode}
                      </td>
                      <td className="px-5 py-4 text-[15px] font-semibold text-primary tabular-nums">
                        {row.oil}
                      </td>
                      <td className="px-5 py-4 text-[15px] font-semibold text-secondary tabular-nums">
                        {row.moisture}
                      </td>
                      <td className="px-5 py-4 text-[15px] text-on-surface tabular-nums">
                        {row.moq}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Factory Capabilities Teaser Banner */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 pb-16">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Năng lực Sản xuất &amp; An toàn Thực phẩm
            </span>
            <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface text-balance">
              Nhà máy tiệt trùng hơi nước &amp; Tách màu Laser khép kín
            </h2>
            <p className="text-[15px] leading-6 text-on-surface-variant text-pretty">
              Đáp ứng đầy đủ kiểm định vi sinh (Salmonella, E.Coli âm tính),
              không chiếu xạ, sẵn sàng cho các đơn hàng OEM và Container FCL đi
              cảng Hải Phòng &amp; Cát Lái.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('factory')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-secondary text-on-secondary text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity duration-150 cursor-pointer"
              >
                <span>Xem Hồ sơ Nhà máy</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact', undefined, 'sample')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-sm font-semibold whitespace-nowrap hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
              >
                <span>Đặt mẫu thử (Sample 500g)</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg aspect-[16/9] border border-outline-variant bg-surface-container">
              <SpiceImage
                src={STITCH_IMAGES.factoryProcessingLine}
                alt="Dây chuyền chế biến gia vị xuất khẩu chuẩn ISO 22000"
                fallbackLabel="Dây chuyền chế biến chuẩn ISO 22000"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
