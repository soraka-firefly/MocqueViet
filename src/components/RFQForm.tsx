import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, Send, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../data/mockSpices';
import { RFQSubmission } from '../types/spice';

interface RFQFormProps {
  variant: 'pdp' | 'full';
  initialProductId?: string;
  initialIntent?: 'rfq' | 'sample' | 'audit';
  onSubmitted?: (submission: RFQSubmission) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RFQForm({
  variant,
  initialProductId,
  initialIntent = 'rfq',
  onSubmitted,
}: RFQFormProps) {
  const defaultProduct =
    PRODUCTS.find((p) => p.id === initialProductId)?.rfqLabel ??
    PRODUCTS[0].rfqLabel;

  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [destinationPort, setDestinationPort] = useState('');
  const [productName, setProductName] = useState(defaultProduct);
  const [incoterms, setIncoterms] = useState('FOB Hải Phòng / Cát Lái');
  const [volumeEstimate, setVolumeEstimate] = useState('');
  const [packagingPreference, setPackagingPreference] = useState(
    'Thùng Carton 10kg / 20kg Net'
  );
  const [requestSample, setRequestSample] = useState(initialIntent === 'sample');
  const [notes, setNotes] = useState(
    initialIntent === 'audit'
      ? 'Đề nghị đặt lịch Audit nhà máy & kiểm tra dây chuyền tiệt trùng hơi nước.'
      : ''
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<RFQSubmission | null>(
    null
  );

  useEffect(() => {
    if (initialProductId) {
      const matched = PRODUCTS.find((p) => p.id === initialProductId);
      if (matched) {
        setProductName(matched.rfqLabel);
      }
    }
  }, [initialProductId]);

  useEffect(() => {
    if (initialIntent === 'sample') {
      setRequestSample(true);
    } else if (initialIntent === 'audit') {
      setNotes((prev) =>
        prev.trim()
          ? prev
          : 'Đề nghị đặt lịch Audit nhà máy & kiểm tra dây chuyền tiệt trùng hơi nước.'
      );
    }
  }, [initialIntent]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (variant === 'full' && !contactName.trim()) {
      nextErrors.contactName = 'Vui lòng nhập họ tên người liên hệ.';
    }
    if (!companyName.trim()) {
      nextErrors.companyName = 'Vui lòng nhập tên doanh nghiệp nhập khẩu.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Vui lòng nhập email doanh nghiệp.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Email chưa đúng định dạng (vd: buyer@company.com).';
    }
    if (!destinationPort.trim()) {
      nextErrors.destinationPort = 'Vui lòng nhập quốc gia & cảng đích (POD).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const submission: RFQSubmission = {
      id: `RFQ-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`,
      createdAt: new Date().toLocaleString('vi-VN'),
      contactName: contactName.trim() || 'Đại diện Thu mua B2B',
      companyName: companyName.trim(),
      email: email.trim(),
      destinationPort: destinationPort.trim(),
      productName,
      incoterms,
      volumeEstimate: volumeEstimate.trim() || 'Theo MOQ tiêu chuẩn',
      packagingPreference,
      requestSample,
      notes: notes.trim(),
      intent: initialIntent,
    };

    setSubmittedRecord(submission);
    onSubmitted?.(submission);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setContactName('');
    setCompanyName('');
    setEmail('');
    setDestinationPort('');
    setVolumeEstimate('');
    setNotes('');
    setErrors({});
  };

  if (submittedRecord) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-surface-container-low border border-secondary/30 rounded-xl p-6 sm:p-8 flex flex-col gap-5"
      >
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider tabular-nums">
              Mã hồ sơ: {submittedRecord.id}
            </span>
            <h3 className="font-headline text-2xl font-medium text-on-surface">
              Đã tiếp nhận Yêu cầu Báo giá (RFQ)
            </h3>
            <p className="text-sm text-on-surface-variant leading-6">
              Chuyên viên Xuất khẩu Mộc Quế Việt sẽ gửi bảng báo giá FOB/CIF kèm
              bộ CoA mẫu tới{' '}
              <strong className="text-on-surface font-semibold">
                {submittedRecord.email}
              </strong>{' '}
              trong vòng 24 giờ làm việc.
            </p>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-xs text-on-surface-variant block">
              Doanh nghiệp nhập khẩu
            </span>
            <span className="font-semibold text-on-surface">
              {submittedRecord.companyName}
            </span>
          </div>
          <div>
            <span className="text-xs text-on-surface-variant block">
              Cảng đích (POD)
            </span>
            <span className="font-semibold text-on-surface">
              {submittedRecord.destinationPort}
            </span>
          </div>
          <div>
            <span className="text-xs text-on-surface-variant block">
              Mặt hàng &amp; Sản lượng
            </span>
            <span className="font-semibold text-on-surface">
              {submittedRecord.productName} · {submittedRecord.volumeEstimate}
            </span>
          </div>
          <div>
            <span className="text-xs text-on-surface-variant block">
              Mẫu thử &amp; Chứng từ
            </span>
            <span className="font-semibold text-secondary">
              {submittedRecord.requestSample
                ? 'Kèm mẫu thử 500g (DHL/FedEx) & CoA'
                : 'Báo giá chính thức & Bộ CoA PDF'}
            </span>
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-sm font-semibold hover:bg-surface-container transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Tạo yêu cầu báo giá mới</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 sm:grid-cols-2 gap-5"
    >
      {variant === 'full' && (
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-on-surface">
            Họ tên &amp; Chức vụ người liên hệ *
          </span>
          <input
            type="text"
            value={contactName}
            onChange={(e) => {
              setContactName(e.target.value);
              if (errors.contactName) {
                setErrors((prev) => ({ ...prev, contactName: '' }));
              }
            }}
            placeholder="VD: Nguyễn Minh Tuấn — Purchasing Manager"
            aria-invalid={Boolean(errors.contactName)}
            className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          {errors.contactName && (
            <span className="text-xs text-error font-medium">
              {errors.contactName}
            </span>
          )}
        </label>
      )}

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-on-surface">
          {variant === 'full'
            ? 'Tên Công ty Nhập khẩu *'
            : 'Tên doanh nghiệp nhập khẩu *'}
        </span>
        <input
          type="text"
          value={companyName}
          onChange={(e) => {
            setCompanyName(e.target.value);
            if (errors.companyName) {
              setErrors((prev) => ({ ...prev, companyName: '' }));
            }
          }}
          placeholder={
            variant === 'full'
              ? 'VD: EuroSpice Trading GmbH'
              : 'VD: EuroSpice GmbH'
          }
          aria-invalid={Boolean(errors.companyName)}
          className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        {errors.companyName && (
          <span className="text-xs text-error font-medium">
            {errors.companyName}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-on-surface">
          Email doanh nghiệp *
        </span>
        <div className="relative flex items-center">
          {variant === 'pdp' && (
            <Mail
              className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
              aria-hidden="true"
            />
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: '' }));
              }
            }}
            placeholder={
              variant === 'pdp'
                ? 'procurement@company.com'
                : 'buyer@company.com'
            }
            aria-invalid={Boolean(errors.email)}
            className={`w-full rounded-lg border border-outline-variant bg-surface py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none ${
              variant === 'pdp' ? 'pl-10 pr-4' : 'px-4'
            }`}
          />
        </div>
        {errors.email && (
          <span className="text-xs text-error font-medium">{errors.email}</span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-on-surface">
          Quốc gia &amp; Cảng đích (POD) *
        </span>
        <input
          type="text"
          value={destinationPort}
          onChange={(e) => {
            setDestinationPort(e.target.value);
            if (errors.destinationPort) {
              setErrors((prev) => ({ ...prev, destinationPort: '' }));
            }
          }}
          placeholder={
            variant === 'full'
              ? 'VD: Rotterdam, Netherlands'
              : 'VD: Hamburg Port, Germany'
          }
          aria-invalid={Boolean(errors.destinationPort)}
          className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        {errors.destinationPort && (
          <span className="text-xs text-error font-medium">
            {errors.destinationPort}
          </span>
        )}
      </label>

      {variant === 'full' ? (
        <>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-on-surface">
              Mặt hàng quan tâm
            </span>
            <select
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              {PRODUCTS.map((item) => (
                <option key={item.id} value={item.rfqLabel}>
                  {item.rfqLabel}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-on-surface">
              Sản lượng &amp; Điều kiện (Incoterms)
            </span>
            <input
              type="text"
              value={volumeEstimate}
              onChange={(e) => setVolumeEstimate(e.target.value)}
              placeholder="VD: 1x40ft HC — CIF Rotterdam"
              className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </label>

          <label className="sm:col-span-2 flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-on-surface">
              Yêu cầu kỹ thuật riêng (Tinh dầu, độ ẩm, đóng gói OEM)
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ghi rõ yêu cầu về hàm lượng tinh dầu, chứng nhận Organic hoặc bao bì nhãn riêng..."
              className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </label>
        </>
      ) : (
        <>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-on-surface">
              Điều kiện giao hàng (Incoterms)
            </span>
            <select
              value={incoterms}
              onChange={(e) => setIncoterms(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option>FOB Hải Phòng / Cát Lái</option>
              <option>CIF Cảng đích</option>
              <option>CNF / CFR Cảng đích</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-on-surface">
              Sản lượng dự kiến (MT / Container)
            </span>
            <input
              type="text"
              value={volumeEstimate}
              onChange={(e) => setVolumeEstimate(e.target.value)}
              placeholder="VD: 1x20ft FCL (~6.5 MT)"
              className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-on-surface">
              Quy cách đóng gói mong muốn
            </span>
            <select
              value={packagingPreference}
              onChange={(e) => setPackagingPreference(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option>Thùng Carton 10kg / 20kg Net</option>
              <option>Bao PP / Kraft 25kg Net</option>
              <option>Đóng gói OEM theo nhãn riêng</option>
            </select>
          </label>
        </>
      )}

      <label className="sm:col-span-2 flex items-center gap-3 pt-1 cursor-pointer">
        <input
          type="checkbox"
          checked={requestSample}
          onChange={(e) => setRequestSample(e.target.checked)}
          className="w-4 h-4 rounded border-outline-variant text-primary accent-primary focus:ring-primary"
        />
        <span className="text-[15px] text-on-surface">
          Tôi muốn nhận kèm mẫu thử 500g và bản sao Chứng nhận USDA/EU Organic
        </span>
      </label>

      <div className="sm:col-span-2 pt-2">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:opacity-90 transition-opacity duration-150 cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>
            {variant === 'full'
              ? 'Gửi Yêu cầu Báo giá Chính thức'
              : 'Gửi Yêu cầu Báo giá (RFQ)'}
          </span>
        </button>
      </div>
    </form>
  );
}
