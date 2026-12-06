import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CatalogPage } from './pages/CatalogPage';
import { ContactRFQPage } from './pages/ContactRFQPage';
import { FactoryProfilePage } from './pages/FactoryProfilePage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SourcingPage } from './pages/SourcingPage';
import { PageId, RFQSubmission } from './types/spice';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Mộc Quế Việt — Xuất khẩu Gia vị & Nông sản Hữu cơ',
  catalog: 'Danh mục Sản phẩm Xuất khẩu — Mộc Quế Việt',
  detail: 'Chi tiết Sản phẩm B2B — Mộc Quế Việt',
  factory: 'Hồ sơ Năng lực Nhà máy — Mộc Quế Việt',
  sourcing: 'Vùng Nguyên liệu & Phát triển Bền vững — Mộc Quế Việt',
  contact: 'Liên hệ & Yêu cầu Báo giá (RFQ) — Mộc Quế Việt',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('cigar-cassia');
  const [rfqIntent, setRfqIntent] = useState<'rfq' | 'sample' | 'audit'>('rfq');
  const [submittedHistory, setSubmittedHistory] = useState<RFQSubmission[]>([]);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const handleNavigate = (
    page: PageId,
    productId?: string,
    intent: 'rfq' | 'sample' | 'audit' = 'rfq'
  ) => {
    if (productId) {
      setSelectedProductId(productId);
    }
    setRfqIntent(intent);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRFQSubmitted = (submission: RFQSubmission) => {
    setSubmittedHistory((prev) => [submission, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'catalog' && (
          <CatalogPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'detail' && (
          <ProductDetailPage
            selectedProductId={selectedProductId}
            onSelectProduct={setSelectedProductId}
            onNavigate={handleNavigate}
            onRFQSubmitted={handleRFQSubmitted}
          />
        )}
        {currentPage === 'factory' && (
          <FactoryProfilePage onNavigate={handleNavigate} />
        )}
        {currentPage === 'sourcing' && (
          <SourcingPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact' && (
          <ContactRFQPage
            initialProductId={selectedProductId}
            initialIntent={rfqIntent}
            submittedHistory={submittedHistory}
            onRFQSubmitted={handleRFQSubmitted}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
