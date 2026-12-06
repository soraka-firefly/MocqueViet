import {
  HARVEST_CALENDAR,
  SOURCING_REGIONS_DETAIL,
  STITCH_IMAGES,
} from '../data/mockSpices';
import { PageId } from '../types/spice';
import { SpiceImage } from '../components/SpiceImage';

interface SourcingPageProps {
  onNavigate: (page: PageId, productId?: string) => void;
}

export function SourcingPage({ onNavigate }: SourcingPageProps) {
  return (
    <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-12 lg:py-16 flex flex-col gap-10">
      <div className="flex flex-col gap-4 max-w-3xl">
        <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
          Truy xuất Nguồn gốc &amp; Cộng đồng Nông dân
        </span>
        <h1 className="font-display text-3xl lg:text-[40px] lg:leading-[46px] font-semibold tracking-tight text-on-surface text-balance">
          3.400 Hecta Rừng Gia vị Hữu cơ &amp; 1.800 Hộ Nông dân Liên kết
        </h1>
        <p className="text-base sm:text-lg leading-7 text-on-surface-variant text-pretty">
          Chúng tôi ký hợp đồng bao tiêu trực tiếp với các hợp tác xã đồng bào
          Dao, Tày tại Yên Bái và Gia Rai tại Tây Nguyên — loại bỏ hoàn toàn
          thương lái trung gian và đảm bảo không sử dụng thuốc diệt cỏ
          Glyphosate.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant aspect-[16/9] bg-surface-container">
        <SpiceImage
          src={STITCH_IMAGES.sourcingYenBaiHills}
          alt="Đồi quế hữu cơ xanh mướt tại Văn Yên, Yên Bái lúc bình minh"
          fallbackLabel="Vùng nguyên liệu hữu cơ Văn Yên, Yên Bái"
        />
      </div>

      {/* 3 Sourcing Regions Detail */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SOURCING_REGIONS_DETAIL.map((region) => (
          <article
            key={region.id}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-primary">
                {region.regionIndex}
              </span>
              <h2 className="font-headline text-2xl font-medium text-on-surface">
                {region.title}
              </h2>
              <p className="text-[15px] leading-6 text-on-surface-variant">
                {region.description}
              </p>
            </div>
            <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-secondary tabular-nums">
                {region.areaOrCoop}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('detail', region.featuredProductId)}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
              >
                Xem nông sản →
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Harvest Calendar Table */}
      <div className="flex flex-col gap-4 pt-4">
        <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface">
          Lịch Thu hoạch &amp; Nguồn cung Ổn định Quanh năm
        </h2>
        <div className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-surface-container-low border-b border-outline-variant">
              <tr>
                <th
                  scope="col"
                  className="px-5 py-3.5 text-xs font-semibold text-on-surface uppercase tracking-wider"
                >
                  Nông sản
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 text-xs font-semibold text-on-surface uppercase tracking-wider"
                >
                  Vụ thu hoạch chính
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 text-xs font-semibold text-on-surface uppercase tracking-wider"
                >
                  Tồn kho dự trữ lạnh
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 text-xs font-semibold text-on-surface uppercase tracking-wider"
                >
                  Khả năng giao hàng
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {HARVEST_CALENDAR.map((row) => (
                <tr key={row.product}>
                  <td className="px-5 py-4 text-[15px] font-semibold text-on-surface">
                    {row.product}
                  </td>
                  <td className="px-5 py-4 text-[15px] text-on-surface-variant">
                    {row.harvestSeason}
                  </td>
                  <td className="px-5 py-4 text-[15px] text-on-surface tabular-nums">
                    {row.coldStorage}
                  </td>
                  <td className="px-5 py-4 text-xs font-semibold text-secondary tabular-nums">
                    {row.deliveryCapacity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
