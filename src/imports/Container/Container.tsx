import svgPaths from "./svg-kra84whnnb";
import { imgGroup } from "./svg-ioydy";
import CountryFlag from "../../app/components/CountryFlag";
import CountryMap from "../../app/components/CountryMap";
import { type AltSupplier, type CepaStatus, type ProductSupplyData, CEPA_KEY } from "../../app/data/supplierData";
import { getCountry } from "../../app/data/countries";
import { useT } from "../../app/context/LanguageContext";

/* ----------------------------------------------------------------------------
 * Container — the body of the Import Dependency detail page.
 *
 * Fully data-driven: pass a ProductSupplyData object and it renders the hero
 * banner, the alternative-supplier country cards, and the current supplier-mix
 * widget for that product. Flags + country map outlines come from the shared
 * CountryFlag / CountryMap components (MOFT Design System assets).
 * ------------------------------------------------------------------------- */

/* --- shared bits ---------------------------------------------------------- */

const CEPA_TEXT_COLOR: Record<CepaStatus, string> = {
  Active: "text-[#083]",
  "In Progress": "text-[#a96c25]",
  None: "text-[#8f8f8f]",
};

/** Globe icon used in the hero banner ("Currently sourced from …"). */
function GlobeIcon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g>
          <path d={svgPaths.p39ee6532} stroke="#6F6E6F" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p390b2e00} stroke="#6F6E6F" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3157ad80} stroke="#6F6E6F" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p64ade80} stroke="#6F6E6F" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p2e7be370} stroke="#6F6E6F" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

/** Leaf icon used in the perishability badge. Colour is driven by `--fill-0`. */
function LeafIcon({ color }: { color: string }) {
  return (
    <div className="flex items-center justify-center overflow-clip relative shrink-0 size-[16px] xl:size-[20px]">
      <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" style={{ ["--fill-0" as string]: color }}>
        <div
          className="absolute inset-[4.92%_13.49%_4.96%_13.45%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.227px_-1.18px] mask-size-[24px_24px]"
          style={{ maskImage: `url('${imgGroup}')` }}
        >
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6125 18.0257">
            <g>
              <path d={svgPaths.p2e39d00} fill="var(--fill-0, #008833)" />
              <path d={svgPaths.p240a57f0} fill="var(--fill-0, #008833)" />
              <path d={svgPaths.p1b74d700} fill="var(--fill-0, #008833)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

/** CEPA trade-agreement status pill. */
function CepaBadge({ status }: { status: CepaStatus }) {
  const t = useT();
  return (
    <div className="bg-[#e5f3eb] flex items-center px-[8px] py-[2px] rounded-[9999px] shrink-0">
      <p
        className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[11px] lg:text-[12px] whitespace-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <span className="text-[#353434]">{t("detail.cepa")}</span>{" "}
        <span className={CEPA_TEXT_COLOR[status]}>{t(CEPA_KEY[status])}</span>
      </p>
    </div>
  );
}

/* --- hero banner ---------------------------------------------------------- */

function HeroBanner({ data }: { data: ProductSupplyData }) {
  const t = useT();
  const perishable = data.perishable;
  const productLabel = t(data.productKey);
  const sourceCountry = t(getCountry(data.currentSource.country)?.nameKey ?? "country.india");
  return (
    <div className="bg-[rgba(255,255,255,0.5)] relative rounded-[16px] xl:rounded-[20px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-[12px] md:p-[14px] xl:p-[16px] gap-[12px] md:gap-[16px] w-full">
        {/* Title + meta */}
        <div className="flex flex-col gap-[6px] xl:gap-[8px] items-start min-w-0" data-name="Country Name">
          <p
            className="font-['Noto_Sans:Display_SemiBold',sans-serif] font-semibold leading-[1.3] text-[#414042] text-[18px] xl:text-[20px] 2xl:text-[24px]"
            style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}
          >
            {t("detail.altSuppliersFor", { product: productLabel })}
          </p>
          <div className="flex flex-wrap gap-x-[16px] gap-y-[4px] items-center">
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#6f6e6f] text-[14px] tracking-[-0.42px] whitespace-nowrap"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("detail.hsPrefix", { code: data.hsCode })}
            </p>
            <div className="flex gap-[4px] h-[20px] items-center">
              <GlobeIcon />
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#db0027] text-[14px] tracking-[-0.42px] whitespace-nowrap"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("detail.currentlySourced", { country: sourceCountry, percent: data.currentSource.percent })}
              </p>
            </div>
          </div>
        </div>

        {/* Perishability badge */}
        <div
          className={`flex gap-[6px] xl:gap-[8px] items-center justify-center px-[12px] xl:px-[16px] py-[6px] xl:py-[8px] rounded-[9999px] shrink-0 ${
            perishable ? "bg-[#fdeee0]" : "bg-[#e5f3eb]"
          }`}
          data-name="Badge"
        >
          <LeafIcon color={perishable ? "#a96c25" : "#008833"} />
          <p
            className={`font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] text-[14px] xl:text-[16px] whitespace-nowrap ${
              perishable ? "text-[#a96c25]" : "text-[#083]"
            }`}
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {perishable ? t("common.perishable") : t("common.nonPerishable")}
          </p>
        </div>
      </div>
    </div>
  );
}

/* --- alternative supplier country card ------------------------------------ */

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-[4px] items-start shrink-0 w-full">
      <p className="leading-[32px] text-[#364153] text-[24px] tracking-[-0.72px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        {value}
      </p>
      <p className="leading-[16px] text-[#6f6e6f] text-[12px] tracking-[-0.36px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        {label}
      </p>
    </div>
  );
}

function SupplierCard({ supplier }: { supplier: AltSupplier }) {
  const t = useT();
  const recommended = !!supplier.recommended;
  const countryName = t(getCountry(supplier.country)?.nameKey ?? "country.india");
  return (
    <div
      className={`relative rounded-[12px] lg:rounded-[14px] shrink-0 w-full lg:flex-1 min-h-[220px] lg:min-h-[240px] xl:min-h-[260px] overflow-hidden ${
        recommended
          ? "bg-[#f9fafa]"
          : "bg-gradient-to-b from-[rgba(255,255,255,0.52)] to-[rgba(255,255,255,0.28)]"
      }`}
      data-name="Country_Card"
    >
      {recommended && (
        <div
          aria-hidden="true"
          className="absolute border border-[#8cb2c4] border-solid inset-0 pointer-events-none rounded-[12px] lg:rounded-[14px]"
        />
      )}
      <div className="flex flex-col gap-[8px] items-start p-[10px] lg:p-[12px] size-full">
        {/* Header: flag + name + recommended badge */}
        <div className="flex gap-[12px] items-center w-full" data-name="Country Name">
          <div className="flex flex-1 gap-[8px] items-center min-w-px">
            <CountryFlag country={supplier.country} size={24} />
            <p
              className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[28px] text-[#353434] text-[18px] truncate"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {countryName}
            </p>
          </div>
          {recommended && (
            <div className="bg-[#f7e9d2] flex gap-[8px] items-center justify-center px-[12px] py-[4px] rounded-[9999px] shrink-0" data-name="Badge">
              <p
                className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#a96c25] text-[14px] whitespace-nowrap"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("common.recommended")}
              </p>
            </div>
          )}
        </div>

        {/* Gradient divider */}
        <div className="h-px w-full shrink-0 bg-gradient-to-r from-[#8cb2c4] via-[#d7c88d] to-[#eccf7e]" />

        {/* Stats + map */}
        <div className="flex gap-[12px] items-center w-full h-[200px] lg:h-[220px] xl:h-[240px] shrink-0" data-name="Country Stats">
          <div
            className="flex flex-col font-['Noto_Sans:Regular',sans-serif] font-normal h-full items-start justify-between shrink-0 w-[110px] whitespace-nowrap"
            data-name="Stat"
          >
            <StatItem value={supplier.exportVolume} label={t("detail.exportVolume")} />
            <StatItem value={supplier.transitToUAE} label={t("detail.transitToUAE")} />
            <StatItem value={`${supplier.currentSupply}%`} label={t("detail.currentSupply")} />
          </div>
          <div className="relative flex-1 shrink min-w-0 max-w-[173px] h-full self-center" data-name="Map">
            <CountryMap country={supplier.country} bordered={recommended} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- current supplier mix widget ------------------------------------------ */

interface MixRow {
  country: string;
  percent: number;
  cepa: CepaStatus;
}

/** Track + fill colours for the supplier-mix bars, by rank (0 = primary). */
const MIX_BAR_STYLE = [
  { fill: "bg-[#cd4747]", track: "bg-[rgba(205,71,71,0.1)]" },
  { fill: "bg-[#eccf7e]", track: "bg-[rgba(236,207,126,0.1)]" },
  { fill: "bg-[#083]", track: "bg-[#e5f3eb]" },
];

function SupplierMixItem({ row, rank }: { row: MixRow; rank: number }) {
  const t = useT();
  const style = MIX_BAR_STYLE[Math.min(rank, MIX_BAR_STYLE.length - 1)];
  const countryName = t(getCountry(row.country)?.nameKey ?? "country.india");
  return (
    <div className="bg-[rgba(255,255,255,0.8)] relative rounded-[12px] shrink-0 w-full overflow-hidden" data-name="Supplier Item">
      <div className="flex flex-col gap-[6px] items-start p-[10px] lg:p-[12px] w-full">
        <div className="flex items-center gap-[8px] w-full">
          <div className="flex items-center gap-[6px] min-w-0 flex-1">
            <CountryFlag country={row.country} size={20} />
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] lg:text-[15px] xl:text-[16px] text-[#353434] truncate"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {countryName}
            </p>
            <p
              className="font-['Noto_Sans:Bold',sans-serif] font-bold text-[14px] lg:text-[15px] xl:text-[16px] text-[#353434] shrink-0"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {row.percent}%
            </p>
          </div>
          <CepaBadge status={row.cepa} />
        </div>
        <div className="w-full">
          <div className={`relative w-full h-[4px] rounded-[100px] ${style.track}`}>
            <div
              className={`absolute top-0 start-0 h-[4px] rounded-[100px] ${style.fill}`}
              style={{ width: `${row.percent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SupplierMixPanel({ data }: { data: ProductSupplyData }) {
  const t = useT();
  // Primary source first, then alternatives sorted by current supply share.
  const rows: MixRow[] = [
    { country: data.currentSource.country, percent: data.currentSource.percent, cepa: data.currentSource.cepa },
    ...[...data.suppliers]
      .sort((a, b) => b.currentSupply - a.currentSupply)
      .map((s) => ({ country: s.country, percent: s.currentSupply, cepa: s.cepa })),
  ];

  return (
    <div
      className="bg-[rgba(255,255,255,0.5)] flex flex-col gap-[10px] lg:gap-[12px] items-start p-[12px] lg:p-[14px] xl:p-[16px] rounded-[14px] lg:rounded-[16px] shrink-0 w-full xl:w-[320px] 2xl:w-[360px]"
      data-name="Supplier Info"
    >
      <p
        className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] text-[15px] lg:text-[16px] xl:text-[17px] text-black w-full"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        {t("detail.supplierMix")}
      </p>
      <div className="flex flex-col gap-[8px] lg:gap-[10px] items-start w-full" data-name="Supplier Mix">
        {rows.map((row, i) => (
          <SupplierMixItem key={row.country} row={row} rank={i} />
        ))}
      </div>
    </div>
  );
}

/* --- page body ------------------------------------------------------------ */

export default function Container({ data }: { data: ProductSupplyData }) {
  const t = useT();
  return (
    <div className="flex flex-col xl:flex-row gap-[16px] xl:gap-[32px] items-stretch w-full" data-name="Container">
      {/* Left column: hero banner + alternative supplier countries */}
      <div className="flex flex-1 flex-col gap-[24px] xl:gap-[32px] items-start min-w-0 w-full" data-name="Country Info">
        <HeroBanner data={data} />
        <div className="flex flex-col gap-[10px] xl:gap-[16px] items-start w-full">
          <p
            className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] text-[15px] lg:text-[16px] xl:text-[17px] text-black"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("detail.altSupplierCountries")}
          </p>
          <div className="flex flex-col lg:flex-row gap-[8px] lg:gap-[10px] w-full">
            {data.suppliers.map((supplier) => (
              <SupplierCard key={supplier.country} supplier={supplier} />
            ))}
          </div>
        </div>
      </div>

      {/* Right column: current supplier mix */}
      <SupplierMixPanel data={data} />
    </div>
  );
}
