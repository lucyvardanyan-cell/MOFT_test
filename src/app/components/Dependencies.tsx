import { useState, useRef, useEffect, useMemo } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import svgPaths from "../../imports/MainContentContainer/svg-6bxmevgv7l";
import { imgGroup, imgGroup1, imgGroup2 } from "../../imports/MainContentContainer/svg-fwjmm";
import WomanMarksTheGlobe from "../../imports/WomanMarksTheGlobe1/WomanMarksTheGlobe1";
import DependenciesByCountry from "./DependenciesByCountry";
import NoResultFound from "../../imports/NoResultFound71/NoResultFound71";
import DependencyCard from "./DependencyCard";
import { useT, useLanguage } from "../context/LanguageContext";
import { getCountry } from "../data/countries";
import type { TranslationKey } from "../data/translations";
import { getDependencies } from "../data/api/dependencies";

// Product name → translation key, for displaying product names in the active language.
const PRODUCT_KEYS: Record<string, TranslationKey> = {
  Rice: "product.rice",
  Wheat: "product.wheat",
  Sugar: "product.sugar",
  "Palm Oil": "product.palmOil",
  Poultry: "product.poultry",
  Beef: "product.beef",
  "Dairy / Milk Powder": "product.dairy",
  Tea: "product.tea",
};

const RISK_KEYS: Record<string, TranslationKey> = {
  High: "risk.severity.high",
  Moderate: "risk.severity.moderate",
  Low: "risk.severity.low",
};

/* ── Sort configuration ─────────────────────────────────────────────────── */

type SortColumn = "default" | "risk" | "dependency" | "altSuppliers" | "topImporters" | "intlPrice";
type SortDir = "asc" | "desc";

/** Numeric rank so Risk sorts Critical → High → Moderate → Low. */
const RISK_RANK: Record<string, number> = { Critical: 4, High: 3, Moderate: 2, Low: 1 };
/** Default direction the first time a user clicks each sortable header. */
const COLUMN_DEFAULT_DIR: Record<Exclude<SortColumn, "default">, SortDir> = {
  risk: "desc",
  dependency: "desc",
  altSuppliers: "desc",
  topImporters: "asc",
  intlPrice: "desc",
};
/** First "(NN%)" in an alternate-suppliers string, e.g. "Pakistan (31%), …" → 31. */
const firstAltPct = (s: string): number => {
  const m = s.match(/\((\d+)%\)/);
  return m ? parseInt(m[1], 10) : 0;
};
/** First importer name (lowercase) from a "X, Y, Z" string — for alphabetical sort. */
const firstImporter = (s: string): string => (s.split(",")[0] || "").trim().toLowerCase();

/** Up + down chevron pair — the active direction is dark, the other is muted. */
function SortIcon({
  column,
  activeColumn,
  dir,
}: {
  column: Exclude<SortColumn, "default">;
  activeColumn: SortColumn;
  dir: SortDir;
}) {
  const isActive = activeColumn === column;
  const upActive = isActive && dir === "asc";
  const downActive = isActive && dir === "desc";
  return (
    <span className="inline-flex flex-col items-center justify-center shrink-0 leading-none">
      <ChevronUp size={10} strokeWidth={2.5} className={upActive ? "text-[#353434]" : "text-[#c5c5c5]"} />
      <ChevronDown size={10} strokeWidth={2.5} className={`-mt-[3px] ${downActive ? "text-[#353434]" : "text-[#c5c5c5]"}`} />
    </span>
  );
}

// UAE importer/distributor brand names — every name that appears in the
// `topImporters` strings maps to its Arabic equivalent. Unknown names fall
// back to the raw English so the data can grow without translation churn.
const IMPORTER_KEYS: Record<string, TranslationKey> = {
  "Al Dahra": "importer.alDahra",
  "KRBL UAE": "importer.krblUae",
  "LuLu Group": "importer.luluGroup",
  "Al Ghurair": "importer.alGhurair",
  Iffco: "importer.iffco",
  "Emirates Grain": "importer.emiratesGrain",
  "Al Khaleej Sugar": "importer.alKhaleejSugar",
  "Emirates Refining": "importer.emiratesRefining",
  "Savola UAE": "importer.savolaUae",
  "Cargill ME": "importer.cargillMe",
  "Al Rawdah": "importer.alRawdah",
  "Al Ain Farms": "importer.alAinFarms",
  "Alyasra Foods": "importer.alyasraFoods",
  "MHP Food": "importer.mhpFood",
  "Al Kabeer": "importer.alKabeer",
  Americana: "importer.americana",
  "Al Ain Dairy": "importer.alAinDairy",
  NFPC: "importer.nfpc",
  "Almarai UAE": "importer.almaraiUae",
  "Lipton UAE": "importer.liptonUae",
  "Ahmad Tea ME": "importer.ahmadTeaMe",
  "Brooke Bond": "importer.brookeBond",
};

// Import category icons as URLs
import BeveragesIcon from "../../assets/category-icons/Icon_Beverages.svg";
import CleaningIcon from "../../assets/category-icons/Icon_Cleaning__Disinfection.svg";
import CondimentsIcon from "../../assets/category-icons/Icon_Condiments.svg";
import DairyIcon from "../../assets/category-icons/Icon_Dairy___Eggs.svg";
import EdibleOilsIcon from "../../assets/category-icons/Icon_Edible_Oils.svg";
import FruitsIcon from "../../assets/category-icons/Icon_Fruits.svg";
import GrainIcon from "../../assets/category-icons/Icon_Grain.svg";
import IndustrialChemicalsIcon from "../../assets/category-icons/Icon_Industrial_Chemicals.svg";
import LabIcon from "../../assets/category-icons/Icon_Lab.svg";
import LegumesIcon from "../../assets/category-icons/Icon_Legumes.svg";
import LiveAnimalsIcon from "../../assets/category-icons/Icon_Live_Animals.svg";
import MeasurementInstrumentsIcon from "../../assets/category-icons/Icon_Measurement_Instruments.svg";
import MeatIcon from "../../assets/category-icons/Icon_Meat.svg";
import MedicalIcon from "../../assets/category-icons/Icon_Medical.svg";
import MedicalDevicesIcon from "../../assets/category-icons/Icon_Medical_Devices.svg";
import MedicalSuppliesIcon from "../../assets/category-icons/Icon_Medical_Supplies.svg";
import PreparedFoodIcon from "../../assets/category-icons/Icon_Prepared_Food.svg";
import SweetenersIcon from "../../assets/category-icons/Icon_SWEETENERS.svg";
import SeaFoodIcon from "../../assets/category-icons/Icon_Sea_Food.svg";
import SpicesIcon from "../../assets/category-icons/Icon_Spices.svg";
import VegetablesIcon from "../../assets/category-icons/Icon_Vegetables.svg";
import WaterIcon from "../../assets/category-icons/Icon_Water___Infrastruction.svg";

// Category icon mapping
const categoryIcons: Record<string, string> = {
  "Beverages": BeveragesIcon,
  "Cleaning__Disinfection": CleaningIcon,
  "Condiments": CondimentsIcon,
  "Dairy___Eggs": DairyIcon,
  "Edible_Oils": EdibleOilsIcon,
  "Fruits": FruitsIcon,
  "Grain": GrainIcon,
  "Industrial_Chemicals": IndustrialChemicalsIcon,
  "Lab": LabIcon,
  "Legumes": LegumesIcon,
  "Live_Animals": LiveAnimalsIcon,
  "Measurement_Instruments": MeasurementInstrumentsIcon,
  "Meat": MeatIcon,
  "Medical": MedicalIcon,
  "Medical_Devices": MedicalDevicesIcon,
  "Medical_Supplies": MedicalSuppliesIcon,
  "Prepared_Food": PreparedFoodIcon,
  "SWEETENERS": SweetenersIcon,
  "Sea_Food": SeaFoodIcon,
  "Spices": SpicesIcon,
  "Vegetables": VegetablesIcon,
  "Water___Infrastruction": WaterIcon,
};

// Product icon component
function ProductIcon({ category }: { category: string }) {
  const iconUrl = categoryIcons[category] || GrainIcon; // Fallback to Grain icon

  return (
    <div className="bg-[#d8e6ed] flex items-center justify-center relative rounded-[6px] shrink-0 size-[28px]">
      <img src={iconUrl} alt={category} className="size-[24px]" />
    </div>
  );
}

interface DependenciesProps {
  onSelectProduct: (productId: string) => void;
  /** When set on mount, opens the "By Country" tab with this country pre-selected.
   *  Used when navigating from a Country result in the global search. */
  initialCountry?: string | null;
}

export default function Dependencies({ onSelectProduct, initialCountry }: DependenciesProps) {
  const t = useT();
  const { lang } = useLanguage();
  const tProduct = (name: string) => (PRODUCT_KEYS[name] ? t(PRODUCT_KEYS[name]) : name);
  const tCountry = (name: string) => {
    const c = getCountry(name);
    return c ? t(c.nameKey) : name;
  };
  const tRisk = (risk: string) => (RISK_KEYS[risk] ? t(RISK_KEYS[risk]) : risk);
  const sep = lang === "ar" ? "، " : ", ";
  // "Pakistan (31%), Thailand (8%), Vietnam (4%)" → translates each country name
  // and joins with the locale-appropriate separator.
  const tAltSuppliers = (s: string) => s.split(", ").map((part) => {
    const m = part.match(/^(.+?)\s*\((\d+%)\)$/);
    return m ? `${tCountry(m[1])} (${m[2]})` : part;
  }).join(sep);
  // "Al Dahra, KRBL UAE, LuLu Group" → translates each importer brand name.
  const tImporters = (s: string) => s.split(", ").map((name) => {
    const key = IMPORTER_KEYS[name.trim()];
    return key ? t(key) : name;
  }).join(sep);

  // Seed from `initialCountry` (set when navigating from the global search's
  // Country results); otherwise fall back to defaults.
  const [activeTab, setActiveTab] = useState<"goods" | "country">(initialCountry ? "country" : "goods");
  const [activeView, setActiveView] = useState<"list" | "grid">("list");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCountry, setSelectedCountry] = useState<string>(initialCountry ?? "");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchFocused, setSearchFocused] = useState<boolean>(false);
  // Table sort: "default" = Risk DESC + Dependency DESC tiebreaker (per spec).
  const [sortColumn, setSortColumn] = useState<SortColumn>("default");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const handleSortClick = (col: Exclude<SortColumn, "default">) => {
    if (sortColumn === col) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortColumn(col);
      setSortDir(COLUMN_DEFAULT_DIR[col]);
    }
    setCurrentPage(1);
  };
  const [itemsPerPage, setItemsPerPage] = useState(7);
  
  const tableContainerRef = useRef<HTMLDivElement>(null);

  // Calculate dynamic items per page based on available height
  useEffect(() => {
    const calculateItemsPerPage = () => {
      if (activeView === "list" && tableContainerRef.current) {
        const container = tableContainerRef.current;
        const containerHeight = container.clientHeight;
        
        // Approximate row height including padding and border (py-12px = 24px + content ≈ 44px per row)
        const rowHeight = 44;
        // Header height (py-12px = 24px + content ≈ 45px)
        const headerHeight = 45;
        // Pagination footer height (py-12px = 24px + content ≈ 56px)
        const footerHeight = 56;
        
        // Calculate available height for rows
        const availableHeight = containerHeight - headerHeight - footerHeight;
        
        // Calculate how many rows can fit
        const calculatedRows = Math.floor(availableHeight / rowHeight);
        
        // Set minimum of 5 rows and maximum of 20 rows
        const newItemsPerPage = Math.max(5, Math.min(calculatedRows, 20));
        
        setItemsPerPage(newItemsPerPage);
      } else {
        // For grid view, use fixed value
        setItemsPerPage(12);
      }
    };

    calculateItemsPerPage();

    // Recalculate on window resize
    const handleResize = () => {
      calculateItemsPerPage();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeView]);

  // Dependencies sourced from /src/app/data/mock/dependencies.json via the
  // accessor in /src/app/data/api/dependencies.ts. When the backend lands,
  // swap getDependencies() to an async fetch — see api/dependencies.ts.
  const dependenciesData = getDependencies();

  const getInventoryColor = (status: string) => {
    switch (status) {
      case "good": return "#083";
      case "warning": return "#f57f3a";
      case "critical": return "#f5555c";
      default: return "#353434";
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "High": return { bg: "#faeded", text: "#cd4747" };
      case "Moderate": return { bg: "#fff3eb", text: "#e06a2b" };
      default: return { bg: "#f4f4f4", text: "#353434" };
    }
  };

  const getProgressColor = (dependency: number) => {
    if (dependency >= 50) return { bg: "#faeded", bar: "#f5555c" };
    if (dependency >= 40) return { bg: "#fff3eb", bar: "#f57f3a" };
    return { bg: "#fff3eb", bar: "#083" };
  };

  // Filter data based on search query
  const filteredData = searchQuery
    ? dependenciesData.filter((item) => {
        const query = searchQuery.toLowerCase();
        return (
          item.product.toLowerCase().includes(query) ||
          item.hsCode.toLowerCase().includes(query) ||
          item.primarySupplier.toLowerCase().includes(query)
        );
      })
    : dependenciesData;

  // Sort. "default" = Risk DESC (Critical → High → Moderate → Low),
  // with Dependency % DESC as the tiebreaker for same-risk rows.
  const sortedData = useMemo(() => {
    const arr = [...filteredData];
    if (sortColumn === "default") {
      arr.sort((a, b) => {
        const dr = (RISK_RANK[b.risk] ?? 0) - (RISK_RANK[a.risk] ?? 0);
        return dr !== 0 ? dr : b.dependency - a.dependency;
      });
      return arr;
    }
    const dirMul = sortDir === "asc" ? 1 : -1;
    arr.sort((a, b) => {
      let cmp = 0;
      switch (sortColumn) {
        case "risk":
          cmp = (RISK_RANK[a.risk] ?? 0) - (RISK_RANK[b.risk] ?? 0);
          if (cmp === 0) cmp = a.dependency - b.dependency;
          break;
        case "dependency":
          cmp = a.dependency - b.dependency;
          break;
        case "altSuppliers":
          cmp = firstAltPct(a.alternateSuppliers) - firstAltPct(b.alternateSuppliers);
          break;
        case "topImporters":
          cmp = firstImporter(a.topImporters).localeCompare(firstImporter(b.topImporters));
          break;
        case "intlPrice":
          cmp = a.intlPrice - b.intlPrice;
          break;
      }
      return cmp * dirMul;
    });
    return arr;
  }, [filteredData, sortColumn, sortDir]);

  // Pagination logic
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = sortedData.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Country data for the selector
  const countries = [
    "India", "Russia", "Brazil", "Indonesia", "Australia", 
    "New Zealand", "Sri Lanka", "Pakistan", "Thailand", 
    "Vietnam", "Canada", "Malaysia", "USA", "Kenya"
  ].sort();

  // Country-specific dependencies data
  const getCountryDependencies = (country: string) => {
    // Mock data based on selected country
    const countryData: Record<string, typeof dependenciesData> = {
      "India": [
        {
          id: 1,
          product: "Rice",
          category: "Legumes",
          hsCode: "1006",
          primarySupplier: "India",
          dependency: 50,
          alternateSuppliers: "Pakistan (31%), Thailand (8%), Vietnam (4%)",
          uaeConsumption: "27.5K",
          uaeConsumptionUnit: "MT",
          inventory: 82,
          inventoryStatus: "good",
          topImporters: "Al Dahra, KRBL UAE, LuLu Group",
          intlPrice: 528,
          priceChange: 4.8,
          mfgCapacity: "—",
          risk: "High"
        },
        {
          id: 2,
          product: "Sugar",
          category: "SWEETENERS",
          hsCode: "1701",
          primarySupplier: "India",
          dependency: 28,
          alternateSuppliers: "Brazil (42%), Thailand (15%)",
          uaeConsumption: "7.5K",
          uaeConsumptionUnit: "MT",
          inventory: 45,
          inventoryStatus: "warning",
          topImporters: "Al Khaleej Sugar, Iffco",
          intlPrice: 412,
          priceChange: 2.1,
          mfgCapacity: "—",
          risk: "Moderate"
        },
        {
          id: 3,
          product: "Tea",
          category: "Beverages",
          hsCode: "9002",
          primarySupplier: "India",
          dependency: 28,
          alternateSuppliers: "Sri Lanka (48%), Kenya (18%)",
          uaeConsumption: "930",
          uaeConsumptionUnit: "MT",
          inventory: 98,
          inventoryStatus: "good",
          topImporters: "Lipton UAE, Ahmad Tea ME",
          intlPrice: 2950,
          priceChange: 1.9,
          mfgCapacity: "—",
          risk: "Moderate"
        },
        {
          id: 4,
          product: "Beef",
          category: "Meat",
          hsCode: "0201",
          primarySupplier: "India",
          dependency: 18,
          alternateSuppliers: "Australia (35%), Brazil (28%)",
          uaeConsumption: "2.3K",
          uaeConsumptionUnit: "MT",
          inventory: 35,
          inventoryStatus: "warning",
          topImporters: "MHP Food, Al Kabeer",
          intlPrice: 5240,
          priceChange: 0.6,
          mfgCapacity: "—",
          risk: "Moderate"
        }
      ],
      "Brazil": [
        {
          id: 1,
          product: "Sugar",
          category: "SWEETENERS",
          hsCode: "1701",
          primarySupplier: "Brazil",
          dependency: 42,
          alternateSuppliers: "India (28%), Thailand (15%)",
          uaeConsumption: "26.8K",
          uaeConsumptionUnit: "MT",
          inventory: 55,
          inventoryStatus: "warning",
          topImporters: "Al Khaleej Sugar, Iffco, Emirates Refining",
          intlPrice: 412,
          priceChange: 2.1,
          mfgCapacity: "—",
          risk: "High"
        },
        {
          id: 2,
          product: "Poultry",
          category: "Live_Animals",
          hsCode: "0207",
          primarySupplier: "Brazil",
          dependency: 45,
          alternateSuppliers: "USA (22%), Thailand (12%)",
          uaeConsumption: "18.2K",
          uaeConsumptionUnit: "MT",
          inventory: 18,
          inventoryStatus: "critical",
          topImporters: "Al Rawdah, Al Ain Farms, Alyasra Foods",
          intlPrice: 1850,
          priceChange: 1.9,
          mfgCapacity: "—",
          risk: "High"
        },
        {
          id: 3,
          product: "Beef",
          category: "Meat",
          hsCode: "0201",
          primarySupplier: "Brazil",
          dependency: 28,
          alternateSuppliers: "Australia (35%), India (18%)",
          uaeConsumption: "3.5K",
          uaeConsumptionUnit: "MT",
          inventory: 28,
          inventoryStatus: "warning",
          topImporters: "MHP Food, Al Kabeer, Americana",
          intlPrice: 5240,
          priceChange: 0.6,
          mfgCapacity: "—",
          risk: "Moderate"
        }
      ],
      "Russia": [
        {
          id: 1,
          product: "Wheat",
          category: "Grain",
          hsCode: "1001",
          primarySupplier: "Russia",
          dependency: 31,
          alternateSuppliers: "Canada (28%), Australia (18%)",
          uaeConsumption: "46.0K",
          uaeConsumptionUnit: "MT",
          inventory: 75,
          inventoryStatus: "good",
          topImporters: "Al Ghurair, Iffco, Emirates Grain",
          intlPrice: 245,
          priceChange: -0.3,
          mfgCapacity: "—",
          risk: "Moderate"
        }
      ],
      "Indonesia": [
        {
          id: 1,
          product: "Palm Oil",
          category: "Edible_Oils",
          hsCode: "1511",
          primarySupplier: "Indonesia",
          dependency: 54,
          alternateSuppliers: "Malaysia (38%)",
          uaeConsumption: "22.4K",
          uaeConsumptionUnit: "MT",
          inventory: 42,
          inventoryStatus: "warning",
          topImporters: "Iffco, Savola UAE, Cargill ME",
          intlPrice: 892,
          priceChange: 1.6,
          mfgCapacity: "—",
          risk: "High"
        }
      ],
      "Australia": [
        {
          id: 1,
          product: "Beef",
          category: "Meat",
          hsCode: "0201",
          primarySupplier: "Australia",
          dependency: 35,
          alternateSuppliers: "Brazil (28%), India (18%)",
          uaeConsumption: "12.6K",
          uaeConsumptionUnit: "MT",
          inventory: 22,
          inventoryStatus: "critical",
          topImporters: "MHP Food, Al Kabeer, Americana",
          intlPrice: 5240,
          priceChange: 0.6,
          mfgCapacity: "—",
          risk: "Moderate"
        },
        {
          id: 2,
          product: "Wheat",
          category: "Grain",
          hsCode: "1001",
          primarySupplier: "Australia",
          dependency: 18,
          alternateSuppliers: "Russia (31%), Canada (28%)",
          uaeConsumption: "8.3K",
          uaeConsumptionUnit: "MT",
          inventory: 68,
          inventoryStatus: "good",
          topImporters: "Al Ghurair, Iffco",
          intlPrice: 245,
          priceChange: -0.3,
          mfgCapacity: "—",
          risk: "Low"
        }
      ],
      "New Zealand": [
        {
          id: 1,
          product: "Dairy / Milk Powder",
          category: "Dairy___Eggs",
          hsCode: "0402",
          primarySupplier: "New Zealand",
          dependency: 32,
          alternateSuppliers: "Netherlands (24%)",
          uaeConsumption: "9.2K",
          uaeConsumptionUnit: "MT",
          inventory: 40,
          inventoryStatus: "warning",
          topImporters: "Al Ain Dairy, NFPC, Almarai UAE",
          intlPrice: 3180,
          priceChange: -5.8,
          mfgCapacity: "—",
          risk: "Moderate"
        }
      ],
      "Sri Lanka": [
        {
          id: 1,
          product: "Tea",
          category: "Beverages",
          hsCode: "9002",
          primarySupplier: "Sri Lanka",
          dependency: 48,
          alternateSuppliers: "India (28%), Kenya (18%)",
          uaeConsumption: "3.3K",
          uaeConsumptionUnit: "MT",
          inventory: 119,
          inventoryStatus: "good",
          topImporters: "Lipton UAE, Ahmad Tea ME, Brooke Bond",
          intlPrice: 2950,
          priceChange: 1.9,
          mfgCapacity: "—",
          risk: "High"
        }
      ]
    };

    return countryData[country] || [];
  };

  // Get data based on selected country
  const countryDependenciesData = selectedCountry ? getCountryDependencies(selectedCountry) : [];
  const countryTotalPages = Math.ceil(countryDependenciesData.length / itemsPerPage);
  const countryStartIndex = (currentPage - 1) * itemsPerPage;
  const countryEndIndex = countryStartIndex + itemsPerPage;
  const currentCountryData = countryDependenciesData.slice(countryStartIndex, countryEndIndex);

  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      {/* Background Container with Padding */}
      <div className="bg-[rgba(255,255,255,0.4)] rounded-[20px] p-[24px] flex-1 flex flex-col min-h-0">
        {/* Controls Section */}
        <div className="flex-shrink-0 mb-[16px]">
          {/* Single Row with Title and Controls */}
          <div className="flex items-center justify-between gap-[16px]">
            {/* Title on the left */}
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[18px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("dependencies.cardTitle")}
            </p>

            {/* Controls on the right */}
            <div className="flex flex-wrap gap-[16px] items-center">
              {/* Tab Switcher */}
              <div className="relative rounded-[16px] border border-[#c5d8e1] h-[44px]">
                <div className="flex gap-[4px] items-center p-[4px] h-full">
                  <button
                    onClick={() => {
                      setActiveTab("goods");
                      setSelectedCountry("");
                      setCurrentPage(1);
                    }}
                    className={`px-[12px] py-[4px] rounded-[14px] transition-colors h-full flex items-center ${
                      activeTab === "goods"
                        ? "bg-[#00bc7c] text-white"
                        : "bg-transparent text-[#353434]"
                    }`}
                  >
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] text-[14px] text-center tracking-[-0.42px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {t("dependencies.tab.byGoods")}
                    </p>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("country");
                      setCurrentPage(1);
                    }}
                    className={`px-[12px] py-[4px] rounded-[14px] transition-colors h-full flex items-center ${
                      activeTab === "country"
                        ? "bg-[#00bc7c] text-white"
                        : "bg-transparent text-[#353434]"
                    }`}
                  >
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] text-[14px] text-center tracking-[-0.42px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {t("dependencies.tab.byCountry")}
                    </p>
                  </button>
                </div>
              </div>

              {/* Country Dropdown - only show in country tab */}
              {activeTab === "country" && selectedCountry && (
                <div className="flex-shrink-0 w-[219px] h-[44px]">
                  <div className="bg-[#f9fafa] relative rounded-[16px] border border-[#c5d8e1] h-full cursor-pointer">
                    <select
                      value={selectedCountry}
                      onChange={(e) => {
                        setSelectedCountry(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full h-full px-[12px] bg-transparent rounded-[16px] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[14px] text-[#353434] appearance-none cursor-pointer focus:outline-none"
                      style={{ 
                        fontVariationSettings: "'CTGR' 0, 'wdth' 100",
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23C5D8E1' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                        backgroundPosition: 'right 0.75rem center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '1.25em 1.25em',
                        paddingRight: '2.5rem'
                      }}
                    >
                      <option value="">{t("dependencies.selectCountry")}</option>
                      <option value="India">{t("country.india")}</option>
                      <option value="China">{t("country.china")}</option>
                      <option value="Saudi Arabia">{t("country.saudiArabia")}</option>
                      <option value="United States">{t("country.unitedStates")}</option>
                      <option value="Germany">{t("country.germany")}</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Search Input - only show in goods tab */}
              {activeTab === "goods" && (
                <div className="flex-shrink-0 w-[219px] h-[44px] group">
                  <div className={`relative rounded-[16px] border h-full transition-all duration-200 ${
                    searchFocused 
                      ? 'bg-white border-[#8cb2c4] shadow-[0_0_0_3px_rgba(140,178,196,0.1)]' 
                      : searchQuery 
                        ? 'bg-white border-[#c5d8e1]'
                        : 'bg-[#f9fafa] border-[#c5d8e1] hover:bg-white hover:border-[#aec9d6]'
                  }`}>
                    <div className="flex items-center gap-[12px] px-[12px] h-full">
                      <div className="flex-shrink-0 size-[16px] transition-all duration-200">
                        <svg className="block size-full" fill="none" viewBox="0 0 14.375 14.3133">
                          <path d={svgPaths.p410ccc0} fill={searchFocused || searchQuery ? "#627d89" : "#919396"} className="transition-colors duration-200" />
                          <path d={svgPaths.p2cdb2100} fill={searchFocused || searchQuery ? "#627d89" : "#919396"} className="transition-colors duration-200" />
                        </svg>
                      </div>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setCurrentPage(1);
                        }}
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                        placeholder={t("dependencies.search")}
                        className="flex-1 bg-transparent border-none outline-none font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[14px] text-[#353434] placeholder:text-[#8f8f8f]"
                        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* View Toggle - show in both tabs, always visible in header */}
              <div className="bg-[rgba(251,252,255,0.5)] flex gap-[8px] h-[44px] items-center p-[8px] rounded-[16px] border border-[#e8f0f3]">
                <button
                  onClick={() => setActiveView("list")}
                  className={`p-[6px] rounded-[8px] transition-colors ${
                    activeView === "list" ? "bg-[#627d89]" : "bg-[#f3f7f9]"
                  }`}
                >
                  <svg className="size-[16px]" fill="none" viewBox="0 0 12.9984 12.3317">
                    <path d={svgPaths.p13c52a80} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.p121d4000} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.p5279e00} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.p199d2f90} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.p30220600} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.pc913100} fill={activeView === "list" ? "white" : "#627D89"} />
                  </svg>
                </button>
                <button
                  onClick={() => setActiveView("grid")}
                  className={`p-[6px] rounded-[8px] transition-colors ${
                    activeView === "grid" ? "bg-[#627d89]" : "bg-[#f3f7f9]"
                  }`}
                >
                  <svg className="size-[16px]" fill="none" viewBox="0 0 14.3333 14.3333">
                    <path d={svgPaths.p5c50900} fill={activeView === "grid" ? "white" : "#627D89"} />
                    <path d={svgPaths.p36861670} fill={activeView === "grid" ? "white" : "#627D89"} />
                    <path d={svgPaths.p32627c80} fill={activeView === "grid" ? "white" : "#627D89"} />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        {activeTab === "goods" ? (
          // By Critical Goods View (List or Grid)
          <div className="flex-1 flex flex-col min-h-0">
            {filteredData.length === 0 ? (
              // No Results Empty State
              <div className="bg-white rounded-[16px] border border-[#e0e0e0] flex flex-col items-center justify-center h-full py-[80px]">
                <div className="flex flex-col items-center gap-[16px] max-w-[300px]">
                  <div className="size-[80px]">
                    <NoResultFound />
                  </div>
                  <div className="text-center">
                    <h3 className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[20px] text-[#353434] mb-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {t("common.noResults.title")}
                    </h3>
                    <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {t("common.noResults.body")}
                    </p>
                  </div>
                </div>
              </div>
            ) : activeView === "grid" ? (
              // Grid View
              <div className="flex-1 overflow-auto pb-[16px]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-[16px] auto-rows-fr">
                  {currentData.map((item) => (
                    <div key={item.id} onClick={() => onSelectProduct(item.id.toString())} className="cursor-pointer">
                      <DependencyCard
                        product={item.product}
                        category={item.category}
                        hsCode={item.hsCode}
                        primarySupplier={item.primarySupplier}
                        dependency={item.dependency}
                        alternateSuppliers={tAltSuppliers(item.alternateSuppliers)}
                        uaeConsumption={item.uaeConsumption}
                        uaeConsumptionUnit={item.uaeConsumptionUnit}
                        inventory={item.inventory}
                        inventoryStatus={item.inventoryStatus}
                        topImporters={tImporters(item.topImporters)}
                        intlPrice={item.intlPrice}
                        priceChange={item.priceChange}
                        mfgCapacity={item.mfgCapacity}
                        risk={item.risk}
                      />
                    </div>
                  ))}
                </div>

                {/* Pagination Controls for Grid */}
                {filteredData.length > itemsPerPage && (
                  <div className="mt-[16px] px-[16px] py-[12px] flex items-center justify-between bg-white rounded-[16px] border border-[#e0e0e0]">
                    <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {t("pagination.showing", { a: startIndex + 1, b: Math.min(endIndex, filteredData.length), n: filteredData.length })}
                    </p>

                    <div className="flex items-center gap-[8px]">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`w-[32px] h-[32px] flex items-center justify-center rounded-[8px] border transition-colors ${
                          currentPage === 1
                            ? "border-[#e0e0e0] text-[#c5c5c5] cursor-not-allowed"
                            : "border-[#c5d8e1] text-[#353434] hover:bg-[#f9fafa]"
                        }`}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>

                      <div className="flex items-center gap-[4px]">
                        {totalPages > 0 && Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`min-w-[32px] h-[32px] px-[8px] rounded-[8px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] transition-colors ${
                              currentPage === page
                                ? "bg-[#8cb2c4] text-white"
                                : "text-[#353434] hover:bg-[#f9fafa]"
                            }`}
                            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                          >
                            {page}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`w-[32px] h-[32px] flex items-center justify-center rounded-[8px] border transition-colors ${
                          currentPage === totalPages
                            ? "border-[#e0e0e0] text-[#c5c5c5] cursor-not-allowed"
                            : "border-[#c5d8e1] text-[#353434] hover:bg-[#f9fafa]"
                        }`}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // List View (Table)
            <div className="bg-white rounded-[16px] border border-[#e0e0e0] overflow-hidden flex-1 flex flex-col">
              <div className="flex-1 overflow-auto" ref={tableContainerRef}>
                <table className="w-full min-w-[1200px]">
                  <thead>
                    <tr className="bg-[#efefef]">
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[50px]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#364153] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>#</p>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[140px]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#364153] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.product")}</p>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[90px]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.hsCode")}</p>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[120px]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.primarySupplier")}</p>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[110px]">
                        <button onClick={() => handleSortClick("dependency")} className="flex items-center gap-[4px] cursor-pointer hover:opacity-70 transition-opacity">
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#364153] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.dependency")}</p>
                          <SortIcon column="dependency" activeColumn={sortColumn} dir={sortDir} />
                        </button>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[160px]">
                        <button onClick={() => handleSortClick("altSuppliers")} className="flex items-center gap-[4px] cursor-pointer hover:opacity-70 transition-opacity">
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.alternateSuppliers")}</p>
                          <SortIcon column="altSuppliers" activeColumn={sortColumn} dir={sortDir} />
                        </button>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[100px]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.uaeConsum")}</p>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[100px]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.inventory")}</p>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[180px]">
                        <button onClick={() => handleSortClick("topImporters")} className="flex items-center gap-[4px] cursor-pointer hover:opacity-70 transition-opacity">
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.topImporters")}</p>
                          <SortIcon column="topImporters" activeColumn={sortColumn} dir={sortDir} />
                        </button>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[120px]">
                        <button onClick={() => handleSortClick("intlPrice")} className="flex items-center gap-[4px] cursor-pointer hover:opacity-70 transition-opacity">
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#364153] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.intlPrice")}</p>
                          <SortIcon column="intlPrice" activeColumn={sortColumn} dir={sortDir} />
                        </button>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[80px]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#364153] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.mfgCapacity")}</p>
                      </th>
                      <th className="px-[8px] py-[12px] text-start border-b border-[#aec9d6] w-[90px]">
                        <button onClick={() => handleSortClick("risk")} className="flex items-center gap-[4px] cursor-pointer hover:opacity-70 transition-opacity">
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#364153] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.risk")}</p>
                          <SortIcon column="risk" activeColumn={sortColumn} dir={sortDir} />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentData.map((item) => {
                      const progressColors = getProgressColor(item.dependency);
                      const riskColors = getRiskColor(item.risk);
                      const inventoryColor = getInventoryColor(item.inventoryStatus);
                      const priceColor = item.priceChange >= 0 ? "#cd4747" : "#083";

                      return (
                        <tr 
                          key={item.id} 
                          onClick={() => onSelectProduct(item.id.toString())} 
                          className="hover:bg-[#f9fafa] transition-colors cursor-pointer"
                        >
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[14px] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {item.id}
                            </p>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <div className="flex gap-[8px] items-center">
                              <ProductIcon category={item.category} />
                              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[14px] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                                {tProduct(item.product)}
                              </p>
                            </div>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <div className="bg-[#d8e6ed] inline-flex items-center px-[8px] py-[4px] rounded-[8px]">
                              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] text-[#7797a7] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                                {item.hsCode}
                              </p>
                            </div>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[14px] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {tCountry(item.primarySupplier)}
                            </p>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <div className="flex flex-col gap-[4px] w-[95px]">
                              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                                {item.dependency}%
                              </p>
                              <div className="h-[4px] w-full rounded-[99px]" style={{ backgroundColor: progressColors.bg }}>
                                <div className="h-full rounded-[99px]" style={{ width: `${item.dependency}%`, backgroundColor: progressColors.bar }} />
                              </div>
                            </div>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[13px] tracking-[-0.39px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {tAltSuppliers(item.alternateSuppliers)}
                            </p>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              <span className="text-[14px] leading-[20px]">{item.uaeConsumption} </span>
                              <span className="text-[10px] leading-[20px]">{item.uaeConsumptionUnit}</span>
                            </p>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[14px] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: inventoryColor }}>
                              {item.inventory} {t("dependencies.unit.days")}
                            </p>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[13px] tracking-[-0.39px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {tImporters(item.topImporters)}
                            </p>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <div className="flex flex-col gap-[6px]">
                              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                                {item.intlPrice} $ /MT
                              </p>
                              <div className="flex gap-[4px] items-center">
                                {item.priceChange >= 0 ? (
                                  <svg className="size-[13px]" fill="none" viewBox="0 0 14.3538 9.88233">
                                    <path d={svgPaths.p261a3980} fill={priceColor} />
                                  </svg>
                                ) : (
                                  <svg className="size-[13px] rotate-180" fill="none" viewBox="0 0 14.3538 9.88233">
                                    <path d={svgPaths.p261a3980} fill={priceColor} />
                                  </svg>
                                )}
                                <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] text-[11px] tracking-[-0.33px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: priceColor }}>
                                  {item.priceChange > 0 ? '+' : ''}{item.priceChange}% {t("depCard.mom")}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6] text-center">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] text-[#353434] text-[12px] tracking-[-0.36px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {item.mfgCapacity}
                            </p>
                          </td>
                          <td className="px-[8px] py-[12px] border-b border-[#aec9d6]">
                            <div className="inline-flex items-center px-[12px] py-[4px] rounded-[9999px]" style={{ backgroundColor: riskColors.bg }}>
                              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: riskColors.text }}>
                                {tRisk(item.risk)}
                              </p>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              {filteredData.length > 0 && (
                <div className="border-t border-[#e0e0e0] px-[16px] py-[12px] flex items-center justify-between bg-white">
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("pagination.showing", { a: startIndex + 1, b: Math.min(endIndex, filteredData.length), n: filteredData.length })}
                  </p>

                  <div className="flex items-center gap-[8px]">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`w-[32px] h-[32px] flex items-center justify-center rounded-[8px] border transition-colors ${
                        currentPage === 1
                          ? "border-[#e0e0e0] text-[#c5c5c5] cursor-not-allowed"
                          : "border-[#c5d8e1] text-[#353434] hover:bg-[#f9fafa]"
                      }`}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>

                    <div className="flex items-center gap-[4px]">
                      {totalPages > 0 && Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`min-w-[32px] h-[32px] px-[8px] rounded-[8px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] transition-colors ${
                            currentPage === page
                              ? "bg-[#8cb2c4] text-white"
                              : "text-[#353434] hover:bg-[#f9fafa]"
                          }`}
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          {page}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`w-[32px] h-[32px] flex items-center justify-center rounded-[8px] border transition-colors ${
                        currentPage === totalPages
                          ? "border-[#e0e0e0] text-[#c5c5c5] cursor-not-allowed"
                          : "border-[#c5d8e1] text-[#353434] hover:bg-[#f9fafa]"
                      }`}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
            )}
          </div>
        ) : (
          // By Country View
          <div className="flex-1 flex flex-col min-h-0">
            {!selectedCountry ? (
              // Country Selector View
              <div className="flex-1 flex items-center justify-center">
                <div className="flex flex-col items-center gap-[24px] max-w-[400px] w-full px-[24px]">
                  {/* Globe Icon */}
                  <div className="w-[180px] h-[180px]">
                    <WomanMarksTheGlobe />
                  </div>

                  {/* Title */}
                  <div className="text-center">
                    <h3 className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[24px] text-[#353434] mb-[8px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      Select the country from the list
                    </h3>
                    <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      Choose a country to view import dependencies
                    </p>
                  </div>

                  {/* Country Dropdown */}
                  <div className="w-full flex justify-center">
                    <select
                      value={selectedCountry}
                      onChange={(e) => {
                        setSelectedCountry(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-[300px] h-[44px] px-[12px] py-[8px] rounded-[16px] border-[1.5px] border-[#c39136] bg-white font-['Noto_Sans:Regular',sans-serif] font-normal text-[16px] text-[#353434] focus:outline-none focus:border-[#c39136] transition-colors cursor-pointer appearance-none outline-none"
                      style={{ 
                        fontVariationSettings: "'CTGR' 0, 'wdth' 100",
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23C39136' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                        backgroundPosition: 'right 0.5rem center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '1.5em 1.5em',
                        paddingRight: '2.5rem',
                        outline: 'none'
                      }}
                    >
                      <option value="">Select a country</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              // By Country - With Selected Country
              <DependenciesByCountry selectedCountry={selectedCountry} activeView={activeView} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}