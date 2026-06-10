import { useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, Plus, Minus } from "lucide-react";
import * as maptilersdk from "@maptiler/sdk";
import "@maptiler/sdk/dist/maptiler-sdk.css";
import GlobeIcon from "./icons/GlobeIcon";
import imgUserProfileImage from "../../imports/Home/d60f323e448b8a6a85a40a1d45dbb3c1ddd962c0.png";
import { useT, useLanguage } from "../context/LanguageContext";
import type { TranslationKey } from "../data/translations";
import Frame2 from "../../imports/Frame2147225150/Frame2147225150";
import RiskPopup from "./RiskPopup";

interface Commodity {
  name: string;
  code: string;
}

interface NewsItem {
  source: string;
  timeAgo: string;
  headline: string;
}

interface RiskData {
  title: string;
  /** Optional translation key for `title` — falls back to `title` when missing. */
  titleKey?: TranslationKey;
  subtitle: string;
  /** Optional translation key for `subtitle`. */
  subtitleKey?: TranslationKey;
  severity: "High" | "Moderate" | "Low";
  code: string;
  description: string;
  /** Optional translation key for `description`. */
  descKey?: TranslationKey;
  commodities: Commodity[];
  news: NewsItem[];
}

interface Risk {
  id: number;
  title: string;
  subtitle: string;
  severity: "High" | "Moderate" | "Low";
  coordinates: [number, number];
  data: RiskData;
}

interface GlobalMonitorProps {
  onNavigateToDetail?: (riskId: number) => void;
  isCollapsed?: boolean;
  /** Called when the user clicks the maximize/minimize map control — toggles
   *  the sidebar collapse (collapsed sidebar = "maximized" map). */
  onToggleCollapse?: () => void;
  /** Optional controlled search query — when provided, GlobalMonitor delegates
   *  state to the parent so the same input can drive a search-results overlay. */
  searchQuery?: string;
  /** Setter paired with {@link searchQuery}; called on every keystroke. */
  onSearchChange?: (value: string) => void;
}

export default function GlobalMonitor({
  onNavigateToDetail,
  isCollapsed = false,
  onToggleCollapse,
  searchQuery: externalSearchQuery,
  onSearchChange,
}: GlobalMonitorProps) {
  const { t, lang } = useLanguage();
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maptilersdk.Map | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);
  const [showModal, setShowModal] = useState(false);
  // Falls back to internal state when the parent doesn't supply a controlled value.
  const [internalSearchQuery, setInternalSearchQuery] = useState<string>("");
  const searchQuery = externalSearchQuery !== undefined ? externalSearchQuery : internalSearchQuery;
  const handleSearchChange = onSearchChange ?? setInternalSearchQuery;
  const isSearching = searchQuery.trim().length > 0;

  /* ── Custom map control handlers ────────────────────────────────────── */
  // Plus / minus rely on MapTiler's built-in clamp behavior (no need to bound
  // the zoom level ourselves — the SDK already does that).
  const handleZoomIn = () => map.current?.zoomIn({ duration: 250 });
  const handleZoomOut = () => map.current?.zoomOut({ duration: 250 });
  // Globe button: collapse the sidebar (so the map gets the full canvas) and
  // fly back to the initial world view. Matches the Figma interaction spec.
  //
  // The "Adjust zoom when sidebar collapses/expands" useEffect below fires an
  // easeTo (~300ms) on every isCollapsed change. To make sure our world-view
  // flyTo wins the animation race, we defer it just past that easeTo when
  // we're the ones triggering the collapse.
  const flyToWorld = () =>
    map.current?.flyTo({ center: [15, 15], zoom: 1.3, duration: 800 });
  const handleResetView = () => {
    if (!isCollapsed && onToggleCollapse) {
      onToggleCollapse();
      setTimeout(flyToWorld, 320);
    } else {
      flyToWorld();
    }
  };

  const risks: Risk[] = [
    {
      id: 1,
      title: "Strait of Hormuz Closure",
      subtitle: "IRGC Naval Exercises",
      severity: "High",
      coordinates: [56.3, 26.5],
      data: {
        title: "Strait of Hormuz Closure",
        titleKey: "risk.hormuz.title",
        subtitle: "IRGC Naval Exercises",
        subtitleKey: "risk.hormuz.subtitle",
        severity: "High",
        code: "ALT-2026-0047",
        description: "IRGC naval exercises have effectively closed the Strait of Hormuz to commercial traffic. This directly impacts 23 commodities transiting through the strait, with petroleum and fertilizers being the most affected. The closure creates significant supply chain disruptions across multiple industries.",
        descKey: "risk.hormuz.desc",
        commodities: [
          { name: "Petroleum Products", code: "HS 2710" },
          { name: "Fertilizers", code: "HS 3102" },
          { name: "Rice", code: "HS 1006" }
        ],
        news: [
          { source: "Reuters", timeAgo: "1 hour ago", timeAgoKey: "time.1h", headline: "IRGC extends naval exercises — commercial traffic remains halted through Hormuz", headlineKey: "news.r1.n1" },
          { source: "Bloomberg", timeAgo: "3 hour ago", timeAgoKey: "time.3h", headline: "Oil prices surge 4.2% on Hormuz closure; Brent crude hits $94/barrel", headlineKey: "news.r1.n2" },
          { source: "Lloyd's List", timeAgo: "8 hour ago", timeAgoKey: "time.8h", headline: "DP World announces emergency capacity expansion at Fujairah container terminal", headlineKey: "news.r1.n3" }
        ]
      }
    },
    {
      id: 2,
      title: "Red Sea Shipping Threat",
      subtitle: "Security Concerns",
      severity: "High",
      coordinates: [43.3, 12.5],
      data: {
        title: "Red Sea Shipping Threat",
        titleKey: "risk.redSea.title",
        subtitle: "Security Concerns",
        subtitleKey: "risk.redSea.subtitle",
        severity: "High",
        code: "ALT-2026-0052",
        description: "Heightened security threats in the Red Sea shipping corridor are forcing vessels to reroute around the Cape of Good Hope. This adds 10-14 days to transit times and significantly increases fuel costs. Container shipping and bulk carriers are most affected by these disruptions.",
        descKey: "risk.redSea.desc",
        commodities: [
          { name: "Container Goods", code: "HS 9999" },
          { name: "Crude Oil", code: "HS 2709" },
          { name: "Electronics", code: "HS 8517" },
          { name: "Textiles", code: "HS 6204" }
        ],
        news: [
          { source: "Reuters", timeAgo: "2 hours ago", timeAgoKey: "time.2h", headline: "Maersk suspends all Red Sea transits, diverts vessels via Cape route", headlineKey: "news.r2.n1" },
          { source: "Financial Times", timeAgo: "5 hours ago", timeAgoKey: "time.5h", headline: "Red Sea diversions add $2.1M per voyage, shipping rates spike 40%", headlineKey: "news.r2.n2" },
          { source: "TradeWinds", timeAgo: "1 day ago", timeAgoKey: "time.1d", headline: "Insurance premiums triple for Red Sea passages amid ongoing security concerns", headlineKey: "news.r2.n3" }
        ]
      }
    },
    {
      id: 3,
      title: "Suez Canal Disruption",
      subtitle: "Traffic Congestion",
      severity: "Moderate",
      coordinates: [32.3, 30.5],
      data: {
        title: "Suez Canal Disruption",
        titleKey: "risk.suez.title",
        subtitle: "Traffic Congestion",
        subtitleKey: "risk.suez.subtitle",
        severity: "Moderate",
        code: "ALT-2026-0038",
        description: "Heavy vessel congestion at the Suez Canal is causing delays of up to 48 hours for southbound traffic. The backlog includes over 80 vessels waiting for transit. This affects both containerized goods and bulk commodities traveling between Europe and Asia.",
        descKey: "risk.suez.desc",
        commodities: [
          { name: "Container Freight", code: "HS 9999" },
          { name: "Grain", code: "HS 1001" },
          { name: "Machinery", code: "HS 8479" }
        ],
        news: [
          { source: "Lloyd's List", timeAgo: "4 hours ago", timeAgoKey: "time.4h", headline: "Suez Canal queues reach 80 vessels as authority struggles with traffic volume", headlineKey: "news.r3.n1" },
          { source: "TradeWinds", timeAgo: "12 hours ago", timeAgoKey: "time.12h", headline: "Container lines face 2-day delays through Suez, adjust schedules", headlineKey: "news.r3.n2" },
          { source: "Bloomberg", timeAgo: "1 day ago", timeAgoKey: "time.1d", headline: "Egypt considers emergency measures to clear Suez Canal backlog", headlineKey: "news.r3.n3" }
        ]
      }
    },
    {
      id: 4,
      title: "South China Sea Tensions",
      subtitle: "Territorial Disputes",
      severity: "Moderate",
      coordinates: [114.0, 12.0],
      data: {
        title: "South China Sea Tensions",
        subtitle: "Territorial Disputes",
        severity: "Moderate",
        code: "ALT-2026-0041",
        description: "Increased military activity and territorial disputes in the South China Sea are creating uncertainty for shipping routes. Several major carriers have implemented precautionary measures and adjusted their routing through the region, particularly affecting electronics and manufactured goods shipments.",
        commodities: [
          { name: "Electronics", code: "HS 8517" },
          { name: "Auto Parts", code: "HS 8708" },
          { name: "Semiconductors", code: "HS 8542" }
        ],
        news: [
          { source: "South China Morning Post", timeAgo: "3 hours ago", timeAgoKey: "time.3h", headline: "Naval exercises in South China Sea prompt shipping route adjustments", headlineKey: "news.r4.n1" },
          { source: "Reuters", timeAgo: "8 hours ago", timeAgoKey: "time.8h", headline: "Container vessels add buffer time for South China Sea transits", headlineKey: "news.r4.n2" },
          { source: "Nikkei Asia", timeAgo: "1 day ago", timeAgoKey: "time.1d", headline: "Electronics shipments face delays as tensions affect South China Sea lanes", headlineKey: "news.r4.n3" }
        ]
      }
    },
    {
      id: 5,
      title: "Panama Canal Delays",
      subtitle: "Water Level Issues",
      severity: "Moderate",
      coordinates: [-79.9, 9.0],
      data: {
        title: "Panama Canal Delays",
        subtitle: "Water Level Issues",
        severity: "Moderate",
        code: "ALT-2026-0044",
        description: "Low water levels at Gatun Lake continue to restrict Panama Canal operations. Daily transit slots have been reduced to 28 vessels, down from the normal 38-40. LNG carriers and container ships face the longest delays, with wait times averaging 7-10 days.",
        commodities: [
          { name: "LNG", code: "HS 2711" },
          { name: "Container Goods", code: "HS 9999" },
          { name: "Grain", code: "HS 1005" }
        ],
        news: [
          { source: "Bloomberg", timeAgo: "5 hours ago", timeAgoKey: "time.5h", headline: "Panama Canal reduces daily transits to 28 as drought conditions persist", headlineKey: "news.r5.n1" },
          { source: "Journal of Commerce", timeAgo: "10 hours ago", timeAgoKey: "time.10h", headline: "LNG carriers face 10-day delays at Panama Canal, seek alternative routes", headlineKey: "news.r5.n2" },
          { source: "Reuters", timeAgo: "1 day ago", timeAgoKey: "time.1d", headline: "Container lines divert cargo to Suez route to avoid Panama Canal backlog", headlineKey: "news.r5.n3" }
        ]
      }
    },
    {
      id: 6,
      title: "Strait of Gibraltar Monitoring",
      subtitle: "Routine Surveillance",
      severity: "Low",
      coordinates: [-5.36, 36.14],
      data: {
        title: "Strait of Gibraltar Monitoring",
        subtitle: "Routine Surveillance",
        severity: "Low",
        code: "ALT-2026-0029",
        description: "Routine monitoring and surveillance operations in the Strait of Gibraltar continue with minimal impact on commercial traffic. Enhanced inspection protocols for select vessels may cause minor delays of 2-4 hours. The strait remains fully operational for all shipping categories.",
        commodities: [
          { name: "Container Goods", code: "HS 9999" },
          { name: "Crude Oil", code: "HS 2709" }
        ],
        news: [
          { source: "TradeWinds", timeAgo: "1 day ago", timeAgoKey: "time.1d", headline: "Gibraltar maintains standard inspection protocols, minimal shipping impact", headlineKey: "news.r6.n1" },
          { source: "Lloyd's List", timeAgo: "2 days ago", timeAgoKey: "time.2d", headline: "Strait of Gibraltar traffic flows normally despite heightened monitoring", headlineKey: "news.r6.n2" }
        ]
      }
    },
    {
      id: 7,
      title: "Strait of Malacca Watch",
      subtitle: "Piracy Concerns",
      severity: "Low",
      coordinates: [100.0, 2.5],
      data: {
        title: "Strait of Malacca Watch",
        subtitle: "Piracy Concerns",
        severity: "Low",
        code: "ALT-2026-0033",
        description: "Increased patrols in the Strait of Malacca have successfully reduced piracy incidents to minimal levels. Shipping continues normally with enhanced security measures. Bulk carriers and tankers maintain regular transit schedules through this critical waterway.",
        commodities: [
          { name: "Crude Oil", code: "HS 2709" },
          { name: "Palm Oil", code: "HS 1511" },
          { name: "Container Goods", code: "HS 9999" }
        ],
        news: [
          { source: "Reuters", timeAgo: "6 hours ago", timeAgoKey: "time.6h", headline: "Malacca Strait patrols report zero piracy incidents this quarter", headlineKey: "news.r7.n1" },
          { source: "TradeWinds", timeAgo: "1 day ago", timeAgoKey: "time.1d", headline: "Oil tanker traffic through Malacca remains robust amid enhanced security", headlineKey: "news.r7.n2" },
          { source: "Nikkei Asia", timeAgo: "2 days ago", timeAgoKey: "time.2d", headline: "Southeast Asian nations strengthen Malacca Strait cooperation", headlineKey: "news.r7.n3" }
        ]
      }
    },
    {
      id: 8,
      title: "Singapore Strait Activity",
      subtitle: "Heavy Traffic",
      severity: "Low",
      coordinates: [103.85, 1.27],
      data: {
        title: "Singapore Strait Activity",
        subtitle: "Heavy Traffic",
        severity: "Low",
        code: "ALT-2026-0031",
        description: "High vessel density in the Singapore Strait continues as expected for one of the world's busiest shipping lanes. Traffic management systems are operating efficiently, maintaining smooth flow despite the volume. Average transit times remain within normal parameters.",
        commodities: [
          { name: "Container Goods", code: "HS 9999" },
          { name: "Petroleum Products", code: "HS 2710" },
          { name: "Chemicals", code: "HS 2902" }
        ],
        news: [
          { source: "The Straits Times", timeAgo: "8 hours ago", timeAgoKey: "time.8h", headline: "Singapore port handles record container volume with minimal delays", headlineKey: "news.r8.n1" },
          { source: "Lloyd's List", timeAgo: "1 day ago", timeAgoKey: "time.1d", headline: "Singapore Strait traffic management systems performing at optimal levels", headlineKey: "news.r8.n2" },
          { source: "TradeWinds", timeAgo: "2 days ago", timeAgoKey: "time.2d", headline: "Heavy vessel traffic through Singapore proceeds smoothly", headlineKey: "news.r8.n3" }
        ]
      }
    },
    {
      id: 9,
      title: "Turkish Straits Passage",
      subtitle: "Commercial Flow",
      severity: "Low",
      coordinates: [29.0, 41.0],
      data: {
        title: "Turkish Straits Passage",
        subtitle: "Commercial Flow",
        severity: "Low",
        code: "ALT-2026-0027",
        description: "Commercial shipping through the Turkish Straits (Bosphorus and Dardanelles) continues at normal levels. Standard traffic regulations are in effect with typical wait times of 8-12 hours for two-way passage coordination. Grain and petroleum shipments from the Black Sea region proceed as scheduled.",
        commodities: [
          { name: "Grain", code: "HS 1001" },
          { name: "Crude Oil", code: "HS 2709" },
          { name: "Iron & Steel", code: "HS 7208" }
        ],
        news: [
          { source: "Reuters", timeAgo: "10 hours ago", timeAgoKey: "time.10h", headline: "Turkish Straits handle steady flow of Black Sea grain exports", headlineKey: "news.r9.n1" },
          { source: "Bloomberg", timeAgo: "1 day ago", timeAgoKey: "time.1d", headline: "Bosphorus transit times remain within normal range for tanker traffic", headlineKey: "news.r9.n2" },
          { source: "TradeWinds", timeAgo: "2 days ago", timeAgoKey: "time.2d", headline: "Black Sea shipping maintains regular schedule through Turkish Straits", headlineKey: "news.r9.n3" }
        ]
      }
    }
  ];

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    // MapTiler API key — read from VITE_MAPTILER_KEY at build time. Falls
    // back to a public demo key so the app still runs locally without a
    // .env file; this fallback MUST be replaced with a real key before
    // production (see handover/SECURITY_AUDIT.md item S-01).
    const mapTilerKey = import.meta.env.VITE_MAPTILER_KEY || "npfqIoL83A1XBKCbI1TA";
    const styleId = import.meta.env.VITE_MAPTILER_STYLE_ID || "019dd8d5-0f0b-7dfc-98a4-b5c873356fdc";
    maptilersdk.config.apiKey = mapTilerKey;

    map.current = new maptilersdk.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/${styleId}/style.json?key=${mapTilerKey}`,
      center: [15, 15],
      zoom: 1.3,
    });

    // Add pulsing animation styles and hide map controls
    const style = document.createElement("style");
    style.textContent = `
      @keyframes pulse-high {
        0%, 100% {
          opacity: 0.6;
          transform: scale(1);
        }
        50% {
          opacity: 0.3;
          transform: scale(1.25);
        }
      }
      @keyframes pulse-moderate {
        0%, 100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.4;
          transform: scale(1.15);
        }
      }
      @keyframes pulse-low {
        0%, 100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.3;
          transform: scale(1.2);
        }
      }
      @keyframes blink-dot {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
      }
      .pulse-high { animation: pulse-high 2s ease-in-out infinite; }
      .pulse-moderate { animation: pulse-moderate 2.5s ease-in-out infinite; }
      .pulse-low { animation: pulse-low 3s ease-in-out infinite; }
      .blink-dot { animation: blink-dot 1.5s ease-in-out infinite; }

      /* Hide MapTiler logo and attribution */
      .maplibregl-ctrl-logo,
      .maplibregl-ctrl-attrib,
      .mapboxgl-ctrl-logo,
      .mapboxgl-ctrl-attrib,
      .maptiler-logo,
      a.maplibregl-ctrl-logo,
      a.mapboxgl-ctrl-logo,
      .maplibregl-ctrl-bottom-left,
      .maplibregl-ctrl-bottom-right,
      .mapboxgl-ctrl-bottom-left,
      .mapboxgl-ctrl-bottom-right {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
      }

      /* Additional hiding for any anchor tags in control areas */
      .maplibregl-ctrl a[href*="maptiler"],
      .maplibregl-ctrl a[href*="mapbox"] {
        display: none !important;
      }

      /* Hide MapTiler's built-in navigation/geolocate controls entirely —
         we render our own stack (maximize / globe / zoom +/-) in React to
         match the Figma design and to wire custom behavior. */
      .maplibregl-ctrl-top-right,
      .maplibregl-ctrl-top-left,
      .maplibregl-ctrl-bottom-left,
      .maplibregl-ctrl-bottom-right,
      .mapboxgl-ctrl-top-right,
      .mapboxgl-ctrl-top-left,
      .mapboxgl-ctrl-bottom-left,
      .mapboxgl-ctrl-bottom-right {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    // Wait for map to load before adding markers
    map.current.on("load", () => {
      if (!map.current) return;

      // Strait of Hormuz marker - Geographic coordinates: 56.3°E, 26.5°N
      const hormuzMarkerEl = document.createElement("div");
      hormuzMarkerEl.innerHTML = `
        <div style="filter: drop-shadow(0px 140.831px 56.332px rgba(140,178,196,0.21)) drop-shadow(0px 58.836px 23.534px rgba(140,178,196,0.15)) drop-shadow(0px 31.456px 12.583px rgba(140,178,196,0.13)) drop-shadow(0px 17.634px 7.054px rgba(140,178,196,0.1)) drop-shadow(0px 9.365px 3.746px rgba(140,178,196,0.08)) drop-shadow(0px 3.897px 1.559px rgba(140,178,196,0.06)); display: flex; flex-direction: column; align-items: center; position: relative; width: 100%; height: 100%; z-index: 100; cursor: pointer;">
          <div style="background: rgba(255,255,255,0.6); display: flex; gap: 6px; align-items: flex-start; overflow: clip; padding: 8px; position: relative; border-radius: 28px; flex-shrink: 0;">
            <div style="display: flex; flex-direction: column; font-family: 'Noto Sans', sans-serif; font-weight: 500; justify-content: center; line-height: 0; position: relative; flex-shrink: 0; color: #353434; font-size: 16px; white-space: nowrap; font-variation-settings: 'CTGR' 0, 'wdth' 100;">
              <p data-i18n-key="globalMonitor.straitOfHormuz" style="line-height: 1.5; margin: 0;">${t("globalMonitor.straitOfHormuz")}</p>
            </div>
            <div style="background: #faeded; display: flex; gap: 4px; align-items: center; justify-content: center; padding: 4px 12px; position: relative; border-radius: 9999px; flex-shrink: 0;">
              <div style="background: #cd4747; position: relative; border-radius: 2px; flex-shrink: 0; width: 4px; height: 4px;"></div>
              <p data-i18n-key="risk.severity.high" style="font-family: 'Noto Sans', sans-serif; font-weight: 500; line-height: 16px; position: relative; flex-shrink: 0; color: #cd4747; font-size: 12px; white-space: nowrap; margin: 0; font-variation-settings: 'CTGR' 0, 'wdth' 100;">${t("risk.severity.high")}</p>
            </div>
          </div>
<div style="position: relative; margin-top: 8px; z-index: 0;">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" style="position: absolute; width: 72px; height: 72px; left: -36px; top: -36px; z-index: 0;" class="pulse-high">
              <circle cx="36" cy="36" fill="#CD4747" r="12" stroke="#CD4747" stroke-opacity="0.27" stroke-width="24" />
            </svg>
            <div style="width: 16px; height: 16px; background: #CD4747; border-radius: 50%; transform: translate(-8px, -8px); position: relative; z-index: 0;" class="blink-dot"></div>
          </div>
        </div>
      `;

      const hormuzMarker = new maptilersdk.Marker({ element: hormuzMarkerEl, anchor: "bottom" })
        .setLngLat([56.3, 26.5])
        .addTo(map.current);

      hormuzMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[0]);
        setShowModal(true);
      });

      // Red Sea marker - Geographic coordinates: 43.3°E, 12.5°N
      const redSeaMarkerEl = document.createElement("div");
      redSeaMarkerEl.innerHTML = `
        <div style="filter: drop-shadow(0px 140.831px 56.332px rgba(140,178,196,0.21)) drop-shadow(0px 58.836px 23.534px rgba(140,178,196,0.15)) drop-shadow(0px 31.456px 12.583px rgba(140,178,196,0.13)) drop-shadow(0px 17.634px 7.054px rgba(140,178,196,0.1)) drop-shadow(0px 9.365px 3.746px rgba(140,178,196,0.08)) drop-shadow(0px 3.897px 1.559px rgba(140,178,196,0.06)); display: flex; flex-direction: column; align-items: center; position: relative; width: 100%; height: 100%; z-index: 100; cursor: pointer;">
          <div style="background: rgba(255,255,255,0.6); display: flex; gap: 6px; align-items: flex-start; overflow: clip; padding: 8px; position: relative; border-radius: 28px; flex-shrink: 0;">
            <div style="display: flex; flex-direction: column; font-family: 'Noto Sans', sans-serif; font-weight: 500; justify-content: center; line-height: 0; position: relative; flex-shrink: 0; color: #353434; font-size: 16px; white-space: nowrap; font-variation-settings: 'CTGR' 0, 'wdth' 100;">
              <p data-i18n-key="globalMonitor.redSea" style="line-height: 1.5; margin: 0;">${t("globalMonitor.redSea")}</p>
            </div>
            <div style="background: #faeded; display: flex; gap: 4px; align-items: center; justify-content: center; padding: 4px 12px; position: relative; border-radius: 9999px; flex-shrink: 0;">
              <div style="background: #cd4747; position: relative; border-radius: 2px; flex-shrink: 0; width: 4px; height: 4px;"></div>
              <p data-i18n-key="risk.severity.high" style="font-family: 'Noto Sans', sans-serif; font-weight: 500; line-height: 16px; position: relative; flex-shrink: 0; color: #cd4747; font-size: 12px; white-space: nowrap; margin: 0; font-variation-settings: 'CTGR' 0, 'wdth' 100;">${t("risk.severity.high")}</p>
            </div>
          </div>
<div style="position: relative; margin-top: 8px; z-index: 0;">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" style="position: absolute; width: 72px; height: 72px; left: -36px; top: -36px; z-index: 0;" class="pulse-high">
              <circle cx="36" cy="36" fill="#CD4747" r="12" stroke="#CD4747" stroke-opacity="0.27" stroke-width="24" />
            </svg>
            <div style="width: 16px; height: 16px; background: #CD4747; border-radius: 50%; transform: translate(-8px, -8px); position: relative; z-index: 0;" class="blink-dot"></div>
          </div>
        </div>
      `;

      const redSeaMarker = new maptilersdk.Marker({ element: redSeaMarkerEl, anchor: "bottom" })
        .setLngLat([43.3, 12.5])
        .addTo(map.current);

      redSeaMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[1]);
        setShowModal(true);
      });

      // Additional Moderate severity markers (no labels, just pulsing dots - smaller size)

      // Suez Canal - Moderate
      const suezMarkerEl = document.createElement("div");
      suezMarkerEl.innerHTML = `
        <div style="position: relative; cursor: pointer;">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style="position: absolute; width: 36px; height: 36px; left: -18px; top: -18px; z-index: 1;" class="pulse-moderate">
            <circle cx="18" cy="18" fill="#e06a2b" r="6" stroke="#e06a2b" stroke-opacity="0.27" stroke-width="12" />
          </svg>
          <div style="width: 12px; height: 12px; background: #e06a2b; border-radius: 50%; transform: translate(-6px, -6px); position: relative; z-index: 2;" class="blink-dot"></div>
        </div>
      `;
      new maptilersdk.Marker({ element: suezMarkerEl, anchor: "center" })
        .setLngLat([32.3, 30.5])
        .addTo(map.current);

      suezMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[2]);
        setShowModal(true);
      });

      // South China Sea - Moderate
      const southChinaSeaMarkerEl = document.createElement("div");
      southChinaSeaMarkerEl.innerHTML = `
        <div style="position: relative; cursor: pointer;">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style="position: absolute; width: 36px; height: 36px; left: -18px; top: -18px; z-index: 1;" class="pulse-moderate">
            <circle cx="18" cy="18" fill="#e06a2b" r="6" stroke="#e06a2b" stroke-opacity="0.27" stroke-width="12" />
          </svg>
          <div style="width: 12px; height: 12px; background: #e06a2b; border-radius: 50%; transform: translate(-6px, -6px); position: relative; z-index: 2;" class="blink-dot"></div>
        </div>
      `;
      new maptilersdk.Marker({ element: southChinaSeaMarkerEl, anchor: "center" })
        .setLngLat([114.0, 12.0])
        .addTo(map.current);

      southChinaSeaMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[3]);
        setShowModal(true);
      });

      // Panama Canal - Moderate
      const panamaMarkerEl = document.createElement("div");
      panamaMarkerEl.innerHTML = `
        <div style="position: relative; cursor: pointer;">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style="position: absolute; width: 36px; height: 36px; left: -18px; top: -18px; z-index: 1;" class="pulse-moderate">
            <circle cx="18" cy="18" fill="#e06a2b" r="6" stroke="#e06a2b" stroke-opacity="0.27" stroke-width="12" />
          </svg>
          <div style="width: 12px; height: 12px; background: #e06a2b; border-radius: 50%; transform: translate(-6px, -6px); position: relative; z-index: 2;" class="blink-dot"></div>
        </div>
      `;
      new maptilersdk.Marker({ element: panamaMarkerEl, anchor: "center" })
        .setLngLat([-79.9, 9.0])
        .addTo(map.current);

      panamaMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[4]);
        setShowModal(true);
      });

      // Additional Low severity markers (no labels, just pulsing dots - smallest size)

      // Strait of Gibraltar - Low
      const gibraltarMarkerEl = document.createElement("div");
      gibraltarMarkerEl.innerHTML = `
        <div style="position: relative; cursor: pointer;">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="position: absolute; width: 28px; height: 28px; left: -14px; top: -14px; z-index: 1;" class="pulse-low">
            <circle cx="14" cy="14" fill="#a96c25" r="5" stroke="#a96c25" stroke-opacity="0.27" stroke-width="9" />
          </svg>
          <div style="width: 10px; height: 10px; background: #a96c25; border-radius: 50%; transform: translate(-5px, -5px); position: relative; z-index: 2;" class="blink-dot"></div>
        </div>
      `;
      new maptilersdk.Marker({ element: gibraltarMarkerEl, anchor: "center" })
        .setLngLat([-5.36, 36.14])
        .addTo(map.current);

      gibraltarMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[5]);
        setShowModal(true);
      });

      // Strait of Malacca - Low
      const malaccaMarkerEl = document.createElement("div");
      malaccaMarkerEl.innerHTML = `
        <div style="position: relative; cursor: pointer;">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="position: absolute; width: 28px; height: 28px; left: -14px; top: -14px; z-index: 1;" class="pulse-low">
            <circle cx="14" cy="14" fill="#a96c25" r="5" stroke="#a96c25" stroke-opacity="0.27" stroke-width="9" />
          </svg>
          <div style="width: 10px; height: 10px; background: #a96c25; border-radius: 50%; transform: translate(-5px, -5px); position: relative; z-index: 2;" class="blink-dot"></div>
        </div>
      `;
      new maptilersdk.Marker({ element: malaccaMarkerEl, anchor: "center" })
        .setLngLat([100.0, 2.5])
        .addTo(map.current);

      malaccaMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[6]);
        setShowModal(true);
      });

      // Singapore Strait - Low
      const singaporeMarkerEl = document.createElement("div");
      singaporeMarkerEl.innerHTML = `
        <div style="position: relative; cursor: pointer;">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="position: absolute; width: 28px; height: 28px; left: -14px; top: -14px; z-index: 1;" class="pulse-low">
            <circle cx="14" cy="14" fill="#a96c25" r="5" stroke="#a96c25" stroke-opacity="0.27" stroke-width="9" />
          </svg>
          <div style="width: 10px; height: 10px; background: #a96c25; border-radius: 50%; transform: translate(-5px, -5px); position: relative; z-index: 2;" class="blink-dot"></div>
        </div>
      `;
      new maptilersdk.Marker({ element: singaporeMarkerEl, anchor: "center" })
        .setLngLat([103.85, 1.27])
        .addTo(map.current);

      singaporeMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[7]);
        setShowModal(true);
      });

      // Turkish Straits (Bosphorus) - Low
      const bosphorusMarkerEl = document.createElement("div");
      bosphorusMarkerEl.innerHTML = `
        <div style="position: relative; cursor: pointer;">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="position: absolute; width: 28px; height: 28px; left: -14px; top: -14px; z-index: 1;" class="pulse-low">
            <circle cx="14" cy="14" fill="#a96c25" r="5" stroke="#a96c25" stroke-opacity="0.27" stroke-width="9" />
          </svg>
          <div style="width: 10px; height: 10px; background: #a96c25; border-radius: 50%; transform: translate(-5px, -5px); position: relative; z-index: 2;" class="blink-dot"></div>
        </div>
      `;
      new maptilersdk.Marker({ element: bosphorusMarkerEl, anchor: "center" })
        .setLngLat([29.0, 41.0])
        .addTo(map.current);

      bosphorusMarkerEl.addEventListener('click', () => {
        setSelectedRisk(risks[8]);
        setShowModal(true);
      });
    });

    return () => {
      map.current?.remove();
      map.current = null;
      // Remove the style element
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  // Re-translate map-marker labels when the language changes (markers are built
  // once on mount; their `[data-i18n-key]` nodes are updated in place here).
  useEffect(() => {
    if (!mapContainer.current) return;
    mapContainer.current.querySelectorAll<HTMLElement>("[data-i18n-key]").forEach((el) => {
      const key = el.getAttribute("data-i18n-key") as TranslationKey | null;
      if (key) el.textContent = t(key);
    });
  }, [lang, t]);

  // Adjust zoom when sidebar collapses/expands
  useEffect(() => {
    if (!map.current) return;

    if (isCollapsed) {
      map.current.easeTo({
        zoom: 1.5,
        duration: 300
      });
    } else {
      map.current.easeTo({
        zoom: 1.3,
        duration: 300
      });
    }
  }, [isCollapsed]);

  return (
    <div className="relative size-full">
      {/* MapTiler Map Container */}
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />

      {/* Header — z-30 so it sits above the search-results overlay (z-20). */}
      <div className="absolute top-[24px] end-[24px] z-30">
        <div className="flex items-center gap-[8px]">
          <Frame2
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            searchPlaceholder={t("search.placeholder.global")}
          />
          <img className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
        </div>
      </div>

      {/* 7 Early Warnings Info Box — hidden while the user is searching so it
          doesn't peek through the search-results overlay. */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 bg-[rgba(255,255,255,0.6)] rounded-[22px] z-10 transition-all duration-300 ${isSearching ? "opacity-0 pointer-events-none" : ""}`}
        style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}
      >
        <div className="flex flex-col gap-[5px] items-start p-[19px] rounded-[inherit]">
          <div className="bg-[#fff3eb] flex gap-[6px] items-center justify-center px-[13px] py-[6px] rounded-[9999px]">
            <div className="bg-[#e06a2b] rounded-[3px] size-[5px]" />
            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] text-[#e06a2b] text-[13px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("globalMonitor.atRisk")}
            </p>
          </div>
          <div className="flex flex-col font-['Noto_Sans:Medium',sans-serif] font-medium justify-center leading-[0] text-[#353434] text-[19px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            <p className="leading-[27px]">{t("globalMonitor.earlyWarnings", { n: 7 })}</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#99deff] border-solid inset-0 pointer-events-none rounded-[22px]" />
      </div>

      {/* Map controls — vertical stack on the right edge, mirroring the Figma
          design (node 321:14569). Three white cards stacked with 8px gaps:
            1. Maximize/Restore — toggles the sidebar (collapsed sidebar gives
               the map more room, like a "fullscreen" map mode).
            2. Globe — resets the camera to the initial world view.
            3. Zoom in / Zoom out — combined in a single taller card.
          Hidden while the search-results overlay is open so it doesn't poke
          through.  z-10 keeps it above the map but below everything else. */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 end-[24px] flex flex-col gap-[8px] z-10 transition-opacity duration-200 ${isSearching ? "opacity-0 pointer-events-none" : ""}`}
      >
        {/* Maximize / Restore */}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? t("map.minimize") : t("map.maximize")}
          className="size-[32px] bg-white rounded-[8px] flex items-center justify-center hover:bg-[#f8fafb] active:scale-95 transition-all shadow-[0px_2px_6px_rgba(53,52,52,0.08)]"
        >
          {isCollapsed
            ? <Minimize2 size={16} className="text-[#353434]" strokeWidth={1.75} />
            : <Maximize2 size={16} className="text-[#353434]" strokeWidth={1.75} />}
        </button>

        {/* Globe — collapse the sidebar + reset to the entire world view.
            Uses the brand globe icon (5-path Figma mark) shared with the
            language switcher so both call sites stay identical. */}
        <button
          type="button"
          onClick={handleResetView}
          aria-label={t("map.resetView")}
          className="size-[32px] bg-white rounded-[8px] flex items-center justify-center hover:bg-[#f8fafb] active:scale-95 transition-all shadow-[0px_2px_6px_rgba(53,52,52,0.08)]"
        >
          <GlobeIcon size={16} color="#353434" />
        </button>

        {/* Zoom in / Zoom out — combined card matching the 32×60 design */}
        <div className="w-[32px] bg-white rounded-[8px] flex flex-col items-center py-[4px] shadow-[0px_2px_6px_rgba(53,52,52,0.08)]">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label={t("map.zoomIn")}
            className="size-[24px] flex items-center justify-center rounded-[6px] hover:bg-[#f0f3f5] active:scale-95 transition-all"
          >
            <Plus size={16} className="text-[#353434]" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label={t("map.zoomOut")}
            className="size-[24px] flex items-center justify-center rounded-[6px] hover:bg-[#f0f3f5] active:scale-95 transition-all"
          >
            <Minus size={16} className="text-[#353434]" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Risk Detail Modal - Slide in from right */}
      {showModal && selectedRisk && (
        <div className="absolute inset-0 z-50">
          {/* Backdrop with blur - more transparent to see map */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(80, 104, 115, 0.54)',
              backdropFilter: 'blur(2px)',
              WebkitBackdropFilter: 'blur(2px)'
            }}
            onClick={() => setShowModal(false)}
          />

          {/* Modal Panel with padding from edges */}
          <div
            className="absolute top-[24px] end-[24px] bottom-[24px] w-[420px]"
            style={{
              animation: 'slideInFromRight 0.3s ease-out'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <RiskPopup
              risk={selectedRisk.data}
              onClose={() => setShowModal(false)}
              onInvestigate={() => {
                setShowModal(false);
                if (onNavigateToDetail) {
                  onNavigateToDetail(selectedRisk.id);
                }
              }}
            />

            {/* Add keyframes for slide animation */}
            <style>{`
              @keyframes slideInFromRight {
                from {
                  transform: translateX(100%);
                  opacity: 0;
                }
                to {
                  transform: translateX(0);
                  opacity: 1;
                }
              }
            `}</style>
          </div>
        </div>
      )}
    </div>
  );
}