import Container from "../../imports/Container/Container";
import imgUserProfileImage from "../../imports/RiskIntelligenceDetailsV2/d60f323e448b8a6a85a40a1d45dbb3c1ddd962c0.png";
import { getSupplierData } from "../data/supplierData";
import NotificationBell from "../components/NotificationBell";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useT } from "../context/LanguageContext";

interface DependencyDetailProps {
  onBack: () => void;
  productId: string;
}

export default function DependencyDetail({ onBack, productId }: DependencyDetailProps) {
  const t = useT();
  // Per-product supplier data, keyed by the id passed from the dependency list.
  const data = getSupplierData(productId);
  const productLabel = t(data.productKey);

  return (
    <div className="flex flex-col size-full">
      {/* Fixed Header */}
      <div className="flex items-start justify-between mb-[16px] xl:mb-[24px] flex-wrap gap-[12px]">
        <div className="flex flex-col gap-[8px] xl:gap-[10px] min-w-0 flex-1">
          <div className="flex items-center gap-[12px] xl:gap-[16px] flex-wrap">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[16px] xl:text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("detail.altSuppliersFor", { product: productLabel })}
            </p>
          </div>
          <div className="flex gap-[8px] items-center text-[#353434] flex-wrap">
            <button
              onClick={onBack}
              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] xl:text-[14px] hover:underline"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("dependencies.cardTitle")}
            </button>
            <span className="text-[13px] xl:text-[14px]">/</span>
            <span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] xl:text-[14px] text-[#8f8f8f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {productLabel}
            </span>
          </div>
        </div>

        {/* Profile Section */}
        <div className="flex gap-[8px] items-center">
          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Notification Bell */}
          <NotificationBell />

          {/* Divider */}
          <div className="flex h-[24.529px] items-center justify-center w-0">
            <div className="rotate-90">
              <div className="h-0 w-[24.529px]">
                <div className="absolute inset-[-1px_0_0_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.5293 1">
                    <line stroke="#353434" x2="24.5293" y1="0.5" y2="0.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* User Profile */}
          <img alt="" className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
        </div>
      </div>

      {/* Detail Content */}
      <div className="flex-1 overflow-auto min-h-0">
        <Container data={data} />
      </div>
    </div>
  );
}