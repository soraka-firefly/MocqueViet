import { Mail, MapPin, Phone } from 'lucide-react';
import { RFQSubmission } from '../types/spice';
import { RFQForm } from '../components/RFQForm';

interface ContactRFQPageProps {
  initialProductId?: string;
  initialIntent?: 'rfq' | 'sample' | 'audit';
  submittedHistory: RFQSubmission[];
  onRFQSubmitted: (submission: RFQSubmission) => void;
}

export function ContactRFQPage({
  initialProductId,
  initialIntent = 'rfq',
  submittedHistory,
  onRFQSubmitted,
}: ContactRFQPageProps) {
  return (
    <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Export Desk Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">
            Cổng Giao dịch B2B &amp; Xuất khẩu
          </span>
          <h1 className="font-display text-3xl lg:text-[40px] lg:leading-[46px] font-semibold tracking-tight text-on-surface text-balance">
            Kết nối Trực tiếp Phòng Xuất khẩu Mộc Quế Việt
          </h1>
          <p className="text-[15px] leading-6 text-on-surface-variant text-pretty">
            Chúng tôi làm việc trực tiếp với nhà nhập khẩu, nhà máy chế biến
            thực phẩm và chuỗi phân phối quốc tế. Hỗ trợ báo giá FOB/CIF, gửi
            mẫu kiểm nghiệm và đặt lịch tham quan nhà máy.
          </p>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <Mail
                className="w-5 h-5 text-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="text-xs font-semibold text-on-surface block">
                  Phòng Kinh doanh Xuất khẩu (Export Desk)
                </span>
                <a
                  href="mailto:export@mocqueviet.vn"
                  className="text-[15px] text-on-surface-variant hover:text-primary transition-colors"
                >
                  export@mocqueviet.vn
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                className="w-5 h-5 text-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="text-xs font-semibold text-on-surface block">
                  Hotline / WhatsApp / WeChat B2B
                </span>
                <span className="text-[15px] text-on-surface-variant tabular-nums">
                  +84 24 3918 4500 · +84 912 884 210
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="w-5 h-5 text-secondary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="text-xs font-semibold text-on-surface block">
                  Trụ sở &amp; Nhà máy
                </span>
                <span className="text-[13px] leading-5 text-on-surface-variant block">
                  VP Hà Nội: Tầng 8, Tòa nhà Nam Á, Cầu Giấy, Hà Nội
                </span>
                <span className="text-[13px] leading-5 text-on-surface-variant block">
                  Nhà máy 1: KCN Nam Yên Bái · Nhà máy 2: Chư Sê, Gia Lai
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <span className="text-xs font-semibold text-secondary">
              Điều khoản Thương mại Tiêu chuẩn
            </span>
            <span className="text-[13px] leading-5 text-on-surface-variant">
              • Incoterms: FOB Hải Phòng / Cát Lái, CIF, CFR
            </span>
            <span className="text-[13px] leading-5 text-on-surface-variant">
              • Thanh toán: T/T (30% cọc, 70% theo bản sao B/L) hoặc L/C at
              sight
            </span>
          </div>

          {submittedHistory.length > 0 && (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Hồ sơ RFQ đã gửi trong phiên ({submittedHistory.length})
              </span>
              <ul className="divide-y divide-outline-variant">
                {submittedHistory.map((item) => (
                  <li
                    key={item.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex flex-col gap-0.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-on-surface tabular-nums">
                        {item.id}
                      </span>
                      <span className="text-secondary font-medium">
                        Đã tiếp nhận
                      </span>
                    </div>
                    <span className="text-on-surface-variant">
                      {item.companyName} · {item.destinationPort}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Complete RFQ Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8">
          <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[38px] font-medium text-on-surface mb-2">
            Phiếu Yêu cầu Báo giá &amp; Mẫu thử (RFQ)
          </h2>
          <p className="text-[13px] leading-5 text-on-surface-variant mb-6">
            Phản hồi báo giá chính thức bằng tiếng Việt hoặc tiếng Anh trong
            vòng 24 giờ.
          </p>

          <RFQForm
            variant="full"
            initialProductId={initialProductId}
            initialIntent={initialIntent}
            onSubmitted={onRFQSubmitted}
          />
        </div>
      </div>
    </section>
  );
}
