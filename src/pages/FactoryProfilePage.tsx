import { useState } from 'react';
import {
  CalendarCheck,
  FileText,
  Globe,
  Leaf,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  FACTORY_PROCESS_STEPS,
  STITCH_IMAGES,
} from '../data/mockSpices';
import { CertificationItem, PageId } from '../types/spice';
import { SpiceImage } from '../components/SpiceImage';

interface FactoryProfilePageProps {
  onNavigate: (
    page: PageId,
    productId?: string,
    intent?: 'rfq' | 'sample' | 'audit'
  ) => void;
}

export function FactoryProfilePage({ onNavigate }: FactoryProfilePageProps) {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  const scrollToCertifications = () => {
    const el = document.getElementById('certifications-section');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Hồ sơ Năng lực Nhà máy (Factory Profile)
            </span>
            <h1 className="font-display text-3xl lg:text-[40px] lg:leading-[46px] font-semibold tracking-tight text-on-surface text-balance">
              Quy mô 12.000 Tấn/Năm &amp; Kiểm soát An toàn Thực phẩm Toàn diện
            </h1>
            <p className="text-base sm:text-lg leading-7 text-on-surface-variant text-pretty">
              Hai tổ hợp nhà máy chế biến tại Yên Bái (18.000 m²) và Gia Lai
              (12.000 m²) được đầu tư dây chuyền tiệt trùng hơi nước, máy tách
              màu quang học và kho lạnh bảo quản độ ẩm tiêu chuẩn quốc tế.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact', undefined, 'audit')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity duration-150 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Đặt lịch Audit Nhà máy</span>
              </button>
              <button
                type="button"
                onClick={scrollToCertifications}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-sm font-semibold whitespace-nowrap hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Xem Chứng nhận &amp; CoA</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-outline-variant aspect-[16/9] bg-surface-container">
              <SpiceImage
                src={STITCH_IMAGES.factoryProcessingLine}
                alt="Dây chuyền tiệt trùng hơi nước và đóng gói tại nhà máy Mộc Quế Việt"
                fallbackLabel="Dây chuyền chế biến Mộc Quế Việt"
              />
            </div>
          </div>
        </div>

        {/* 4 Scale Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-primary tabular-nums">
              30.000 m²
            </span>
            <span className="text-[15px] font-semibold text-on-surface">
              Tổng diện tích 2 Nhà máy
            </span>
            <span className="text-[13px] text-on-surface-variant">
              KCN Nam Yên Bái &amp; Chư Sê, Gia Lai
            </span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-primary tabular-nums">
              12.000 MT
            </span>
            <span className="text-[15px] font-semibold text-on-surface">
              Công suất chế biến / năm
            </span>
            <span className="text-[13px] text-on-surface-variant">
              Đáp ứng hợp đồng dài hạn 12 tháng
            </span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-secondary tabular-nums">
              100%
            </span>
            <span className="text-[15px] font-semibold text-on-surface">
              Tiệt trùng hơi nước (Steam)
            </span>
            <span className="text-[13px] text-on-surface-variant">
              Không chiếu xạ, an toàn vi sinh EU
            </span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface tabular-nums">
              45+ Cont/tháng
            </span>
            <span className="text-[15px] font-semibold text-on-surface">
              Năng lực xuất khẩu FCL
            </span>
            <span className="text-[13px] text-on-surface-variant">
              Cảng Hải Phòng &amp; Cát Lái
            </span>
          </div>
        </div>
      </section>

      {/* Quality Control & Processing Flow */}
      <section className="bg-surface-container-low border-y border-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-t-[9999px] rounded-b-lg p-4">
              <div className="overflow-hidden rounded-t-[9999px] rounded-b-md aspect-[4/3] bg-surface-container">
                <SpiceImage
                  src={STITCH_IMAGES.factoryQcLab}
                  alt="Phòng Lab kiểm nghiệm tinh dầu và vi sinh"
                  fallbackLabel="Phòng Lab kiểm nghiệm ISO/IEC 17025"
                />
              </div>
              <div className="pt-4 px-2 pb-1">
                <span className="text-xs font-semibold text-secondary block">
                  PHÒNG LAB NỘI BỘ CHUẨN ISO/IEC 17025
                </span>
                <span className="text-[13px] leading-5 text-on-surface-variant">
                  Kiểm tra tinh dầu, độ ẩm, tro tổng và tạp chất trước khi đóng
                  kiện.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Quy trình Chế biến 6 Bước Khép kín
              </span>
              <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface">
                Từ vùng nguyên liệu đến Container xuất khẩu
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FACTORY_PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-1.5"
                >
                  <span className="text-xs font-semibold text-primary">
                    {item.step}
                  </span>
                  <p className="text-[13px] leading-5 text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Food Safety Certifications */}
      <section
        id="certifications-section"
        className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 flex flex-col gap-8"
      >
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
            Chứng nhận Quốc tế
          </span>
          <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface">
            Sẵn sàng thông quan tại các thị trường khó tính nhất
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg font-semibold text-on-surface">
                    {cert.title}
                  </span>
                  {cert.icon === 'shield' && (
                    <ShieldCheck
                      className="w-5 h-5 text-primary shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {cert.icon === 'eco' && (
                    <Leaf
                      className="w-5 h-5 text-secondary shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {cert.icon === 'public' && (
                    <Globe
                      className="w-5 h-5 text-primary shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  {cert.description}
                </p>
              </div>
              <div className="pt-3 border-t border-outline-variant flex items-center justify-between text-xs">
                <span className="text-on-surface-variant tabular-nums">
                  Mã: {cert.code}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="font-semibold text-primary hover:underline cursor-pointer"
                >
                  Chi tiết hồ sơ →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certification Detail Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-lg w-full p-6 sm:p-8 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                  Hồ sơ Chứng nhận Xuất khẩu
                </span>
                <h3
                  id="cert-modal-title"
                  className="font-headline text-2xl font-medium text-on-surface mt-1"
                >
                  {activeCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Đóng cửa sổ chứng nhận"
                className="w-10 h-10 rounded-lg border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-on-surface-variant">Mã chứng nhận</span>
                <span className="font-semibold text-on-surface tabular-nums">
                  {activeCert.code}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-on-surface-variant">Tổ chức cấp</span>
                <span className="font-semibold text-on-surface text-right">
                  {activeCert.issuer}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-on-surface-variant">Hiệu lực</span>
                <span className="font-semibold text-secondary tabular-nums">
                  {activeCert.validUntil}
                </span>
              </div>
              <div className="pt-2 border-t border-outline-variant">
                <span className="text-xs text-on-surface-variant block mb-1">
                  Phạm vi chứng nhận
                </span>
                <span className="text-[13px] leading-5 text-on-surface">
                  {activeCert.scope}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                className="px-4 py-2.5 rounded-lg border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container-low cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveCert(null);
                  onNavigate('contact', undefined, 'sample');
                }}
                className="px-5 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:opacity-90 cursor-pointer"
              >
                Yêu cầu bản sao CoA &amp; Chứng nhận
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
