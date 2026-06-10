import svgPaths from "./svg-vo7tpwkxne";
import { imgGroup } from "./svg-7apkq";

function Group() {
  return (
    <div className="absolute inset-[8.33%_13.71%_8.35%_13.62%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.269px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <div className="absolute inset-[-1.88%_-2.15%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.2529 27.66">
          <g id="Group">
            <path d={svgPaths.p3a95d000} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group />
    </div>
  );
}

function Icon() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]" data-name="Icon">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Critical Goods">
        <ClipPathGroup />
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-full items-start justify-center relative shrink-0" data-name="Content">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Rice
      </p>
      <div className="bg-[#d8e6ed] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[4px] relative rounded-[4px] shrink-0" data-name="Tags">
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#7797a7] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          1006
        </p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px relative" data-name="Content">
      <Icon />
      <div className="flex flex-row items-center self-stretch">
        <Content1 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Content />
      <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          High
        </p>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-[46px] items-start min-w-px relative" data-name="content">
      <p className="leading-[16px] relative shrink-0 text-[#919396] text-[12px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        UAE Demand
      </p>
      <p className="leading-[1.5] relative shrink-0 text-[#414042] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        42,000 MT
      </p>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-[46px] items-start min-w-px relative" data-name="content">
      <p className="leading-[16px] relative shrink-0 text-[#919396] text-[12px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Current Top Supplier
      </p>
      <p className="leading-[1.5] relative shrink-0 text-[#414042] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        India (53%)
      </p>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex font-['Noto_Sans:Regular',sans-serif] font-normal items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Content2 />
      <Content3 />
    </div>
  );
}

export default function UnifiedCardTemplate() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center p-[16px] relative rounded-[24px] size-full" data-name="Unified Card Template">
      <Container />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.25px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 346.75 0.5">
            <path d="M0.25 0.25H346.5" id="Line 16" stroke="url(#paint0_linear_4025_1019)" strokeLinecap="round" strokeWidth="0.5" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4025_1019" x1="-7.45472" x2="-7.04746" y1="0.10961" y2="12.1472">
                <stop stopColor="#8CB2C4" />
                <stop offset="0.478091" stopColor="#D7C88D" />
                <stop offset="0.855769" stopColor="#ECCF7E" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <Container1 />
    </div>
  );
}