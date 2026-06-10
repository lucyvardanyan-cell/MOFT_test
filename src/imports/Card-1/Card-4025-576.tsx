import svgPaths from "./svg-b95srzrzvp";
import { imgGroup } from "./svg-1xn9h";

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

function Frame1() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Critical Goods">
        <ClipPathGroup />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center px-[8px] py-[2px] relative rounded-[8px] shrink-0">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        0201
      </p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-full items-start justify-center relative shrink-0">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Beef
      </p>
      <Frame />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame1 />
      <div className="flex flex-row items-center self-stretch">
        <Frame7 />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[194px]">
      <Frame2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame3 />
      <div className="bg-[#fff3eb] content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#e06a2b] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Moderate
        </p>
      </div>
    </div>
  );
}

function Progress1() {
  return (
    <div className="bg-[#faeded] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f5555c] flex-[1_0_0] min-h-px relative rounded-[99px] w-[53.08px]" />
      </div>
    </div>
  );
}

function Progress() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#364153] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        35%
      </p>
      <Progress1 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative" data-name="content">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] min-w-full relative shrink-0 text-[#919396] text-[12px] w-[min-content]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Import Share
      </p>
      <Progress />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[120px] items-start justify-center relative shrink-0 w-full">
      <Content />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame5 />
    </div>
  );
}

export default function Card() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center p-[16px] relative rounded-[20px] size-full" data-name="Card">
      <Frame4 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.25px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
            <path d="M0.25 0.25H340.5" id="Line 16" stroke="url(#paint0_linear_4024_1470)" strokeLinecap="round" strokeWidth="0.5" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4024_1470" x1="-7.32121" x2="-6.90679" y1="0.10961" y2="12.1467">
                <stop stopColor="#8CB2C4" />
                <stop offset="0.478091" stopColor="#D7C88D" />
                <stop offset="0.855769" stopColor="#ECCF7E" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <Frame6 />
    </div>
  );
}