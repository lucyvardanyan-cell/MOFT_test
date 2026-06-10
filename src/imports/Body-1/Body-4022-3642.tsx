import svgPaths from "./svg-u96auue1rk";
import { imgGroup, imgGroup1 } from "./svg-bib07";

function TabSwitcherItem() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center px-[32px] py-[6px] relative rounded-[24px] shrink-0" data-name="Tab Switcher Item">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#353434] text-[16px] text-center tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        By Critical Goods
      </p>
    </div>
  );
}

function TabSwitcherItem1() {
  return (
    <div className="bg-[#00bc7c] content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[6px] relative rounded-[14px] shrink-0" data-name="Tab Switcher Item">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[16px] text-center text-white tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        By Country
      </p>
    </div>
  );
}

function TabsSwitcherGroup() {
  return (
    <div className="content-stretch flex gap-[4px] items-start p-[4px] relative rounded-[16px] shrink-0" data-name="Tabs Switcher Group">
      <div aria-hidden="true" className="absolute border border-[#c5d8e1] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <TabSwitcherItem />
      <TabSwitcherItem1 />
    </div>
  );
}

function Dropdown() {
  return (
    <div className="bg-white h-[44px] relative rounded-[16px] shrink-0 w-[240px]" data-name="Dropdown">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[inherit] size-full">
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[#353434] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Australia
        </p>
        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[16px]" data-name="chevron">
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
            <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5567 5.73163">
                <path d={svgPaths.p1bfb4080} fill="var(--fill-0, #364153)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[11.47%_9.38%_11.46%_9.39%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.502px_-1.835px] mask-size-[16px_16px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9984 12.3317">
        <g id="Group">
          <path d={svgPaths.p13c52a80} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p121d4000} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p5279e00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p199d2f90} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p30220600} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.pc913100} fill="var(--fill-0, white)" id="Vector_6" />
        </g>
      </svg>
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

function List() {
  return (
    <div className="bg-[#627d89] content-stretch flex items-center p-[6px] relative rounded-[8px] shrink-0" data-name="List">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon">
        <ClipPathGroup />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[5.21%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.833px_-0.833px] mask-size-[16px_16px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3333 14.3333">
        <g id="Group">
          <path d={svgPaths.p5c50900} fill="var(--fill-0, #627D89)" id="Vector" />
          <path d={svgPaths.p36861670} fill="var(--fill-0, #627D89)" id="Vector_2" />
          <path d={svgPaths.p32627c80} fill="var(--fill-0, #627D89)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup1() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group1 />
    </div>
  );
}

function List1() {
  return (
    <div className="bg-[#f3f7f9] content-stretch flex items-center p-[6px] relative rounded-[8px] shrink-0" data-name="List">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon">
        <ClipPathGroup1 />
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[rgba(251,252,255,0.5)] content-stretch flex gap-[8px] h-[44px] items-center p-[8px] relative rounded-[16px] shrink-0" data-name="Input">
      <div aria-hidden="true" className="absolute border border-[#e8f0f3] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <List />
      <List1 />
    </div>
  );
}

function SectionControls() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Section Controls">
      <TabsSwitcherGroup />
      <Dropdown />
      <Input />
    </div>
  );
}

function SectionHeader() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Section Header">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[18px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Import Dependencies
      </p>
      <SectionControls />
    </div>
  );
}

function SubsectionHeader() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Subsection Header">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[16px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Products UAE Currently Imports from Australia
      </p>
      <div className="flex flex-row items-center self-stretch">
        <div className="bg-[#e5f3eb] h-full relative rounded-[9999px] shrink-0" data-name="Badge">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[4px] relative size-full">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[0] relative shrink-0 text-[#083] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                <span className="leading-[20px] text-[#353434]">CEPA:</span>
                <span className="leading-[20px]">{` Active`}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Subsection() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Subsection">
      <SubsectionHeader />
    </div>
  );
}

function HeadingCell() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] min-w-px relative text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            #
          </p>
        </div>
      </div>
    </div>
  );
}

function SortIcon() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell1() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Product
          </p>
          <SortIcon />
        </div>
      </div>
    </div>
  );
}

function SortIcon1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell2() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#353434] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            HS Code
          </p>
          <SortIcon1 />
        </div>
      </div>
    </div>
  );
}

function SortIcon2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell3() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Import Share
          </p>
          <SortIcon2 />
        </div>
      </div>
    </div>
  );
}

function SortIcon3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell4() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Risk
          </p>
          <SortIcon3 />
        </div>
      </div>
    </div>
  );
}

function Slot() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Slot">
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[38px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[381px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell1 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[381px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell2 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[381px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell3 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[381px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell4 />
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[8.33%_13.71%_8.35%_13.62%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.269px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%_-2.86%_-2.5%_-2.87%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.4396 20.995">
          <g id="Group">
            <path d={svgPaths.p1cb1fc0} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup2() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup2 />
      </div>
    </div>
  );
}

function Progress() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f57f3a] flex-[1_0_0] min-h-px relative rounded-[99px] w-[32.28px]" data-name="Progress Bar" />
      </div>
    </div>
  );
}

function Slot1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          1
        </p>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[16px] relative size-full">
            <Frame />
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Rice
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                1006
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                35%
              </p>
              <Progress />
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#f7e9d2] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#a96c25] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                Moderate
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[8.31%_8.32%_8.33%_8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-1.995px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.003 21.005">
          <g id="Group">
            <path d={svgPaths.p1108e500} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup3() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup3 />
      </div>
    </div>
  );
}

function Progress1() {
  return (
    <div className="bg-[#e5f3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#414042] flex-[1_0_0] min-h-px relative rounded-[99px] w-[11.48px]" data-name="Progress Bar" />
      </div>
    </div>
  );
}

function Slot2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          2
        </p>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[16px] relative size-full">
            <Frame1 />
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Wheat
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                1001
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                18%
              </p>
              <Progress1 />
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#f7e9d2] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#a96c25] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                Moderate
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableProductsUaeCurrentlyImportsFromAustralia() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1562px]" data-name="Table_Products UAE Currently Imports from Australia">
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot />
      </div>
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot1 />
      </div>
      <div className="bg-[#f9fafa] content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot2 />
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="bg-[rgba(255,255,255,0.4)] relative rounded-[20px] shrink-0 w-full" data-name="Section">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative size-full">
        <SectionHeader />
        <Subsection />
        <TableProductsUaeCurrentlyImportsFromAustralia />
      </div>
    </div>
  );
}

function SectionTitle() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Section Title">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[16px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Import Opportunity `}</p>
    </div>
  );
}

function HeadingCell5() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] min-w-px relative text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            #
          </p>
        </div>
      </div>
    </div>
  );
}

function SortIcon4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell6() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Product
          </p>
          <SortIcon4 />
        </div>
      </div>
    </div>
  );
}

function SortIcon5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell7() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#353434] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            HS Code
          </p>
          <SortIcon5 />
        </div>
      </div>
    </div>
  );
}

function SortIcon6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell8() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            UAE Demand
          </p>
          <SortIcon6 />
        </div>
      </div>
    </div>
  );
}

function SortIcon7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell9() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Current Top Supplier	`}</p>
          <SortIcon7 />
        </div>
      </div>
    </div>
  );
}

function SortIcon8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sort_Icon">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86501">
              <path d={svgPaths.p3cb2dd00} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77833 2.86582">
              <path d={svgPaths.p25fe7800} fill="var(--fill-0, #364153)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell10() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Risk
          </p>
          <SortIcon8 />
        </div>
      </div>
    </div>
  );
}

function Slot3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[38px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell5 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] h-[54px] items-center min-w-px relative" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell6 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] h-[54px] items-center min-w-px relative" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell7 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] h-[54px] items-center min-w-px relative" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell8 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] h-[54px] items-center min-w-px relative" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell9 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] h-[54px] items-center min-w-px relative" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell10 />
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[8.33%_13.71%_8.35%_13.62%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.269px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%_-2.86%_-2.5%_-2.87%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.4396 20.995">
          <g id="Group">
            <path d={svgPaths.p1cb1fc0} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup4() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group4 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup4 />
      </div>
    </div>
  );
}

function Slot4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          1
        </p>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[16px] relative size-full">
            <Frame2 />
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Rice
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                1006
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              <span className="leading-[20px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`42K `}</span>
              <span className="leading-[20px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                MT
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              India (53%)
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                Critical
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.0002 21.0002">
          <g id="Group">
            <path d={svgPaths.p1a475e00} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p10ae9b80} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p3c81ac00} id="Vector_3" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p3ec09380} id="Vector_4" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p39960a00} id="Vector_5" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p24024ca0} id="Vector_6" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p23abd600} id="Vector_7" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p1cc93b80} id="Vector_8" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup5() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group5 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup5 />
      </div>
    </div>
  );
}

function Slot5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          2
        </p>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[16px] relative size-full">
            <Frame3 />
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Sugar
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                1701
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              <span className="leading-[20px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`35K `}</span>
              <span className="leading-[20px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                MT
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Brazil (42%)
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#fff3eb] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#e06a2b] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                High
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute bottom-[8.33%] left-1/4 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-6px_-2px] mask-size-[24px_24px] right-1/4 top-[8.33%]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%_-4.17%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 21.0005">
          <g id="Group">
            <path d={svgPaths.p33f49500} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p3e84db80} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.5 14.5V13.5" id="Vector_3" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M0.5 13.4805V12.4805" id="Vector_4" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p3b149280} id="Vector_5" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup6() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group6 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup6 />
      </div>
    </div>
  );
}

function Slot6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          3
        </p>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[16px] relative size-full">
            <Frame4 />
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Palm Oil
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                1511
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              <span className="leading-[20px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`28K `}</span>
              <span className="leading-[20px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                MT
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Indonesia (54%)
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                Critical
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[8.33%_11.62%_8.33%_11.64%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.794px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%_-2.71%_-2.5%_-2.72%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4178 20.9999">
          <g id="Group">
            <path d={svgPaths.p2f912480} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p281c1ac0} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.pf836780} id="Vector_3" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p2cd48e00} id="Vector_4" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p17d49600} id="Vector_5" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p1e19c600} id="Vector_6" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p17d59600} id="Vector_7" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <g id="Vector_8" />
            <g id="Vector_9" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup7() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group7 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup7 />
      </div>
    </div>
  );
}

function Slot7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          4
        </p>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[16px] relative size-full">
            <Frame5 />
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Poultry
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                0207
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              <span className="leading-[20px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`22K `}</span>
              <span className="leading-[20px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                MT
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Brazil (45%)
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#fff3eb] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#e06a2b] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                High
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[14.21%_8.33%_13.91%_8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-3.41px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <div className="absolute inset-[-2.9%_-2.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 18.2507">
          <g id="Group">
            <path d="M0.5 7.50004H20.5" id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p37c69d00} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.pb025a00} id="Vector_3" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p86b3a00} id="Vector_4" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p3ace6900} id="Vector_5" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup8() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group8 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup8 />
      </div>
    </div>
  );
}

function Slot8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          5
        </p>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[16px] relative size-full">
            <Frame6 />
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              Dairy / Milk Powder
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                0402
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#364153] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              <span className="leading-[24px] text-[16px]">{`@@K `}</span>
              <span className="leading-[24px] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                MT
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              New Zealand (32%)
            </p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
            <div className="bg-[#f4f4f4] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#6f6e6f] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                Moderate
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableContent() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-x-clip overflow-y-auto relative w-full" data-name="Table Content">
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot4 />
      </div>
      <div className="bg-[#f9fafa] content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot5 />
      </div>
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot6 />
      </div>
      <div className="bg-[#f9fafa] content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot7 />
      </div>
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot8 />
      </div>
    </div>
  );
}

function TableImportOpportunityGaps() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-[1562px]" data-name="Table_Import Opportunity Gaps">
      <div className="bg-white content-stretch flex items-center overflow-clip shrink-0 sticky top-0 w-full" data-name="Table Group">
        <Slot3 />
      </div>
      <TableContent />
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px overflow-clip relative w-full" data-name="Section">
      <SectionTitle />
      <TableImportOpportunityGaps />
    </div>
  );
}

function Footer() {
  return <div className="absolute bg-[#d9d9d9] h-[360px] left-[1595.5px] rounded-[8px] top-[114px] w-[4px]" data-name="Footer" />;
}

function Section1() {
  return (
    <div className="bg-[rgba(255,255,255,0.4)] flex-[1_0_0] min-h-px relative rounded-[20px] w-full" data-name="Section">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative size-full">
        <Section2 />
        <Footer />
      </div>
    </div>
  );
}

export default function Body() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative size-full" data-name="Body">
      <Section />
      <Section1 />
    </div>
  );
}