import svgPaths from "./svg-66dtp5w8ez";
import { imgGroup } from "./svg-e7sfs";

function Group() {
  return (
    <div className="absolute inset-[19.19%_8.31%_19.25%_8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-4.605px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <div className="absolute inset-[-2.54%_-1.87%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.6728 20.7006">
          <g id="Group">
            <path d={svgPaths.p361c8100} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.pa0b3900} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p369cee00} id="Vector_3" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p239e080} id="Vector_4" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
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

function Container3() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Critical Goods">
        <ClipPathGroup />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-full items-start justify-center relative shrink-0" data-name="Container">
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

function Container2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <Container3 />
      <div className="flex flex-row items-center self-stretch">
        <Container4 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[194px]" data-name="Container">
      <Container2 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Critical
        </p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans:Regular',sans-serif] font-normal gap-[6px] items-start mr-[-0.75px] relative shrink-0 w-[166px]" data-name="content">
      <p className="leading-[16px] relative shrink-0 text-[#919396] text-[12px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Primary Supplier
      </p>
      <p className="leading-[1.5] relative shrink-0 text-[#414042] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        India
      </p>
    </div>
  );
}

function Progress() {
  return (
    <div className="bg-[#faeded] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f5555c] flex-[1_0_0] min-h-px relative rounded-[99px] w-[53.08px]" data-name="Progress Bar" />
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[175px]" data-name="content">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-full relative shrink-0 text-[#919396] text-[12px] w-[min-content]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Dependency
      </p>
      <div className="content-stretch flex flex-col items-end relative shrink-0 w-[100px]" data-name="Progress">
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          50%
        </p>
        <Progress />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Content />
      <Content1 />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans:Regular',sans-serif] font-normal gap-[6px] items-start relative shrink-0 w-full" data-name="content">
      <p className="leading-[16px] min-w-full relative shrink-0 text-[#919396] text-[12px] w-[min-content]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Alternate Suppliers
      </p>
      <p className="leading-[1.5] relative shrink-0 text-[#414042] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Pakistan (31%), Thailand (8%), Vietnam (4%)
      </p>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans:Regular',sans-serif] font-normal gap-[6px] items-start relative shrink-0 w-full" data-name="content">
      <p className="leading-[16px] min-w-full relative shrink-0 text-[#919396] text-[12px] w-[min-content]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Top UAE Importers
      </p>
      <p className="leading-[1.5] relative shrink-0 text-[#414042] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Al Dahra, KRBL UAE, LuLu Group
      </p>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start mr-[-0.75px] relative shrink-0 w-[166px] whitespace-nowrap" data-name="content">
      <p className="leading-[16px] relative shrink-0 text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        UAE Consum.
      </p>
      <p className="leading-[1.5] relative shrink-0 text-[#414042] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        46.0K MT
      </p>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[175px]" data-name="content">
      <p className="leading-[16px] min-w-full relative shrink-0 text-[#919396] text-[12px] w-[min-content]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Inventory
      </p>
      <p className="leading-[1.5] relative shrink-0 text-[#083] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        75 days
      </p>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex font-['Noto_Sans:Regular',sans-serif] font-normal items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Content4 />
      <Content5 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans:Regular',sans-serif] font-normal gap-[6px] items-start mr-[-0.75px] relative shrink-0 w-[166px] whitespace-nowrap" data-name="content">
      <p className="leading-[16px] relative shrink-0 text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Mfg. Capacity
      </p>
      <p className="leading-[1.5] relative shrink-0 text-[#6f6e6f] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Soon
      </p>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#414042] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        2145 $ / MT
      </p>
      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="growth">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-180">
            <div className="h-[9.625px] relative w-[14px]">
              <div className="absolute inset-[0_0_-2.67%_-2.53%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3538 9.88233">
                  <path d={svgPaths.p261a3980} fill="var(--stroke-0, #008833)" id="Vector 62" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#8f3232] text-[0px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="leading-none text-[#083] text-[12px]">{`+4.8% `}</span>
          <span className="leading-none text-[#083] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MoM
          </span>
        </p>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-col h-[46px] items-start justify-between relative shrink-0 w-[175px]" data-name="content">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#919396] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Intl. Price
      </p>
      <Container9 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Content6 />
      <Content7 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.25px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
            <path d="M0.25 0.25H340.5" id="Line 17" stroke="var(--stroke-0, #BFD0EC)" strokeLinecap="round" strokeOpacity="0.8" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
      <Content2 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.25px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
            <path d="M0.25 0.25H340.5" id="Line 17" stroke="var(--stroke-0, #BFD0EC)" strokeLinecap="round" strokeOpacity="0.8" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
      <Content3 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.25px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
            <path d="M0.25 0.25H340.5" id="Line 17" stroke="var(--stroke-0, #BFD0EC)" strokeLinecap="round" strokeOpacity="0.8" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
      <Container7 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.25px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
            <path d="M0.25 0.25H340.5" id="Line 17" stroke="var(--stroke-0, #BFD0EC)" strokeLinecap="round" strokeOpacity="0.8" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
      <Container8 />
    </div>
  );
}

export default function Card() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_17.634px_7.054px_rgba(140,178,196,0.06),0px_9.365px_3.746px_rgba(140,178,196,0.04),0px_3.897px_1.559px_rgba(140,178,196,0.03)] flex flex-col gap-[16px] items-start justify-center p-[16px] relative rounded-[20px] size-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[#99deff] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Container />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.25px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
            <path d="M0.25 0.25H340.5" id="Line 16" stroke="url(#paint0_linear_4026_1317)" strokeLinecap="round" strokeWidth="0.5" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4026_1317" x1="-7.32121" x2="-6.90679" y1="0.10961" y2="12.1467">
                <stop stopColor="#8CB2C4" />
                <stop offset="0.478091" stopColor="#D7C88D" />
                <stop offset="0.855769" stopColor="#ECCF7E" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <Container5 />
    </div>
  );
}