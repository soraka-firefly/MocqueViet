import { Leaf } from 'lucide-react';
import { PageId } from '../types/spice';

interface FooterProps {
  onNavigate: (page: PageId, productId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-on-surface text-surface border-t border-outline-variant mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left w-fit cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Leaf className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-headline text-xl font-semibold text-surface">
              Mộc Quế Việt
            </span>
          </button>
          <p className="text-xs leading-5 text-outline-variant">
            Công ty TNHH Xuất khẩu Gia vị &amp; Nông sản Hữu cơ Mộc Quế Việt. Kết nối nông sản bản địa với thị trường quốc tế.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <span className="text-xs font-semibold text-surface uppercase tracking-wider">
            Danh mục B2B
          </span>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="text-xs leading-5 text-outline-variant hover:text-surface transition-colors text-left cursor-pointer"
          >
            Quế Rừng Yên Bái (Cassia)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="text-xs leading-5 text-outline-variant hover:text-surface transition-colors text-left cursor-pointer"
          >
            Hồ tiêu Đen &amp; Trắng
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="text-xs leading-5 text-outline-variant hover:text-surface transition-colors text-left cursor-pointer"
          >
            Hoa Hồi &amp; Thảo quả
          </button>
          <button
            type="button"
            onClick={() => onNavigate('detail', 'cigar-cassia')}
            className="text-xs leading-5 text-outline-variant hover:text-surface transition-colors text-left cursor-pointer"
          >
            Thông số &amp; Báo giá (RFQ)
          </button>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <span className="text-xs font-semibold text-surface uppercase tracking-wider">
            Năng lực &amp; Nguồn gốc
          </span>
          <button
            type="button"
            onClick={() => onNavigate('factory')}
            className="text-xs leading-5 text-outline-variant hover:text-surface transition-colors text-left cursor-pointer"
          >
            Hồ sơ Nhà máy ISO 22000
          </button>
          <button
            type="button"
            onClick={() => onNavigate('sourcing')}
            className="text-xs leading-5 text-outline-variant hover:text-surface transition-colors text-left cursor-pointer"
          >
            Vùng nguyên liệu Hữu cơ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('factory')}
            className="text-xs leading-5 text-outline-variant hover:text-surface transition-colors text-left cursor-pointer"
          >
            Chứng nhận USDA / EU Organic
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="text-xs font-semibold text-surface uppercase tracking-wider">
            Phòng Xuất khẩu
          </span>
          <a
            href="mailto:export@mocqueviet.vn"
            className="text-xs leading-5 text-outline-variant hover:text-surface transition-colors"
          >
            export@mocqueviet.vn
          </a>
          <span className="text-xs leading-5 text-outline-variant tabular-nums">
            +84 24 3918 4500
          </span>
          <span className="text-xs leading-5 text-outline-variant">
            Nhà máy 1: KCN Nam Yên Bái
          </span>
          <span className="text-xs leading-5 text-outline-variant">
            Nhà máy 2: Chư Sê, Gia Lai
          </span>
        </div>
      </div>
    </footer>
  );
}
