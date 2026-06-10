import svgPaths from "./svg-6bxmevgv7l";
import { imgGroup, imgGroup1, imgGroup2 } from "./svg-fwjmm";

function TabSwitcherItem() {
  return (
    <div className="bg-[#00bc7c] content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[6px] relative rounded-[14px] shrink-0" data-name="Tab Switcher Item">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[16px] text-center text-white tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        By Critical Goods
      </p>
    </div>
  );
}

function TabSwitcherItem1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[6px] relative rounded-[24px] shrink-0" data-name="Tab Switcher Item">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#353434] text-[16px] text-center tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        By Country
      </p>
    </div>
  );
}

function TabsSwitcherGroup() {
  return (
    <div className="h-full relative rounded-[16px] shrink-0" data-name="Tabs Switcher Group">
      <div aria-hidden="true" className="absolute border border-[#c5d8e1] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center p-[4px] relative size-full">
          <TabSwitcherItem />
          <TabSwitcherItem1 />
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[5.29%_5.07%_5.25%_5.08%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.22px_-1.27px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.375 14.3133">
        <g id="Group">
          <path d={svgPaths.p410ccc0} fill="var(--fill-0, #919396)" id="Vector" />
          <path d={svgPaths.p2cdb2100} fill="var(--fill-0, #919396)" id="Vector_2" />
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

function InputRow() {
  return (
    <div className="bg-[#f9fafa] relative rounded-[16px] shrink-0 w-full" data-name="input-row">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative size-full">
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[16px]" data-name="Icon_Wrapper">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
              <ClipPathGroup />
            </div>
          </div>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#8f8f8f] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Search Commodities...
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5d8e1] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[11.47%_9.38%_11.46%_9.39%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.502px_-1.835px] mask-size-[16px_16px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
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

function ClipPathGroup1() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group1 />
    </div>
  );
}

function List() {
  return (
    <div className="bg-[#627d89] content-stretch flex items-center p-[6px] relative rounded-[8px] shrink-0" data-name="List">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon">
        <ClipPathGroup1 />
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[5.21%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.833px_-0.833px] mask-size-[16px_16px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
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

function ClipPathGroup2() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group2 />
    </div>
  );
}

function List1() {
  return (
    <div className="bg-[#f3f7f9] content-stretch flex items-center p-[6px] relative rounded-[8px] shrink-0" data-name="List">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon">
        <ClipPathGroup2 />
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

function TabsAndSearchContainer() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Tabs and Search Container">
      <div className="flex flex-row items-center self-stretch">
        <TabsSwitcherGroup />
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[219px]" data-name="Input Field">
        <InputRow />
      </div>
      <Input />
    </div>
  );
}

function SubheaderContainer() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Subheader Container">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[18px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Import Dependencies
      </p>
      <TabsAndSearchContainer />
    </div>
  );
}

function Divider() {
  return <div className="absolute bg-[#d9d9d9] h-[749px] left-[1596px] rounded-[8px] top-[146px] w-[4px]" data-name="Divider" />;
}

function SortIcon() {
  return <div className="content-stretch flex flex-col h-[16px] items-start relative shrink-0 w-[8px]" data-name="Sort_Icon" />;
}

function HeadingCell() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            #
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

function HeadingCell1() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Product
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

function HeadingCell2() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] min-w-px relative text-[#353434] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            HS Code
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

function HeadingCell3() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#353434] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Primary Supplier
          </p>
          <SortIcon3 />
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

function HeadingCell4() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Dependency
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
            <div className="absolute inset-[-17.45%_-8.65%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.77833 3.86501">
                <path d={svgPaths.p38c15300} fill="var(--fill-0, #7797A7)" id="Vector" stroke="var(--stroke-0, #7797A7)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[8px]" data-name="Icon_Wrapper">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
          <div className="absolute inset-[34.18%_13.89%_30%_13.89%]" data-name="Vector">
            <div className="absolute inset-[-17.45%_-8.65%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.77833 3.86582">
                <path d={svgPaths.p37d34f00} fill="var(--fill-0, #7797A7)" id="Vector" stroke="var(--stroke-0, #7797A7)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingCell5() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#aec9d6] border-l-2 border-r-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] min-w-px relative text-[#7797a7] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Alternate Suppliers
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

function HeadingCell6() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#353434] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            UAE Consum.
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

function HeadingCell7() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Inventory
          </p>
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

function HeadingCell8() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#353434] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Top UAE Importers
          </p>
          <SortIcon8 />
        </div>
      </div>
    </div>
  );
}

function SortIcon9() {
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
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Intl. Price
          </p>
          <SortIcon9 />
        </div>
      </div>
    </div>
  );
}

function SortIcon10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[8px]" data-name="Sort_Icon">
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
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[8px] py-[16px] relative size-full">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Mfg. Capacity
          </p>
          <SortIcon10 />
        </div>
      </div>
    </div>
  );
}

function SortIcon11() {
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

function HeadingCell11() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative" data-name="Heading-cell">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] min-w-px relative text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Risk
          </p>
          <SortIcon11 />
        </div>
      </div>
    </div>
  );
}

function Slot() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[38px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[176px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell1 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[92px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell2 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[153px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell3 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[124px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell4 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[170px]" data-name="Table Header">
        <HeadingCell5 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[130px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell6 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[113px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell7 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[193px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell8 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[130px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell9 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] h-[54px] items-center min-w-px relative" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell10 />
      </div>
      <div className="content-stretch flex h-[54px] items-center relative shrink-0 w-[99px]" data-name="Table Header">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <HeadingCell11 />
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[8.33%_13.71%_8.35%_13.62%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.269px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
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

function ClipPathGroup3() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup3 />
      </div>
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

function Slot1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          1
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Rice
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            1006
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          India
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            50%
          </p>
          <Progress />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#353434] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Pakistan (31%), Thailand (8%), Vietnam (4%)
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="leading-[24px] text-[16px]">{`27.5K `}</span>
          <span className="leading-[24px] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#083] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          82 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#353434] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Al Dahra, KRBL UAE, LuLu Group
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[0] relative shrink-0 text-[#353434] text-[0px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="leading-[24px] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            528
          </span>
          <span className="leading-[24px] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` $ /MT`}</span>
        </p>
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="growth">
          <div className="h-[9.625px] relative shrink-0 w-[14px]">
            <div className="absolute inset-[0_0_-2.67%_-2.53%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3538 9.88233">
                <path d={svgPaths.p261a3980} fill="var(--stroke-0, #CD4747)" id="Vector 62" />
              </svg>
            </div>
          </div>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#cd4747] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            +4.8% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            High
          </p>
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[8.31%_8.32%_8.33%_8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-1.995px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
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

function ClipPathGroup4() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group4 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup4 />
      </div>
    </div>
  );
}

function Progress1() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#083] flex-[1_0_0] min-h-px relative rounded-[99px] w-[32.28px]" data-name="Progress Bar" />
      </div>
    </div>
  );
}

function Slot2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          2
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame1 />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Wheat
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            1001
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Russia
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            31%
          </p>
          <Progress1 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#353434] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Canada (28%),   Australia (18%)`}</p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="leading-[24px] text-[16px]">{`46.0K `}</span>
          <span className="leading-[24px] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#083] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          75 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Al Ghurair, Iffco,                           Emirates Grain`}</p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#353434] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          245 $ /MT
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
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#083] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            -0.3% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#fff3eb] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#e06a2b] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Moderate
          </p>
        </div>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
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

function Frame2() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup5 />
      </div>
    </div>
  );
}

function Progress2() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f57f3a] flex-[1_0_0] min-h-px relative rounded-[99px] w-[42.68px]" data-name="Progress Bar" />
      </div>
    </div>
  );
}

function Slot3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          3
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame2 />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Sugar
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            1701
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Brazil
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            42%
          </p>
          <Progress2 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#353434] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`India (28%),        Thailand (15%)`}</p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            26.8K
          </span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` `}</span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#f57f3a] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          55 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#353434] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Al Khaleej Sugar, Iffco,                           Emirates Refining`}</p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          412 $ /MT
        </p>
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="growth">
          <div className="h-[9.625px] relative shrink-0 w-[14px]">
            <div className="absolute inset-[0_0_-2.67%_-2.53%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3538 9.88233">
                <path d={svgPaths.p261a3980} fill="var(--stroke-0, #CD4747)" id="Vector 62" />
              </svg>
            </div>
          </div>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#cd4747] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            +2.1% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            High
          </p>
        </div>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute bottom-[8.33%] left-1/4 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-6px_-2px] mask-size-[24px_24px] right-1/4 top-[8.33%]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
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

function Frame3() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup6 />
      </div>
    </div>
  );
}

function Progress3() {
  return (
    <div className="bg-[#faeded] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f5555c] flex-[1_0_0] min-h-px relative rounded-[99px] w-[53.08px]" data-name="Progress Bar" />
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
          4
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame3 />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Palm Oil
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            1511
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Indonesia
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            54%
          </p>
          <Progress3 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#364153] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Malaysia (38%)
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            22.4K
          </span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` `}</span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#f57f3a] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          42 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Iffco, Savola UAE,                     Cargill ME`}</p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          892 $ /MT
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
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#083] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            -1.4% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            High
          </p>
        </div>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[8.33%_11.62%_8.33%_11.64%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.794px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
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

function Frame4() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup7 />
      </div>
    </div>
  );
}

function Progress4() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f57f3a] flex-[1_0_0] min-h-px relative rounded-[99px] w-[42.68px]" data-name="Progress Bar" />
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
          5
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame4 />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Poultry
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            0207
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Brazil
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            45%
          </p>
          <Progress4 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`USA (22%),          Thailand (12%)`}</p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            18.2K
          </span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` `}</span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#cd4747] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          18 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Al Rawdah,Al Ain Farms,     Alyasra Foods`}</p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          1850 $ /MT
        </p>
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="growth">
          <div className="h-[9.625px] relative shrink-0 w-[14px]">
            <div className="absolute inset-[0_0_-2.67%_-2.53%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3538 9.88233">
                <path d={svgPaths.p261a3980} fill="var(--stroke-0, #CD4747)" id="Vector 62" />
              </svg>
            </div>
          </div>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#cd4747] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            +1.9% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            High
          </p>
        </div>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[19.19%_8.31%_19.25%_8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-4.605px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
      <div className="absolute inset-[-3.38%_-2.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.0046 15.7754">
          <g id="Group">
            <path d={svgPaths.p2f9e1700} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p34b62a00} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p9e2f400} id="Vector_3" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p1f445200} id="Vector_4" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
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

function Frame5() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup8 />
      </div>
    </div>
  );
}

function Progress5() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#083] flex-[1_0_0] min-h-px relative rounded-[99px] w-[32.28px]" data-name="Progress Bar" />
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
          6
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame5 />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Beef
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            0201
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Australia
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            35%
          </p>
          <Progress5 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Brazil (28%),          India (18%)`}</p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            12.6K
          </span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` `}</span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#cd4747] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          22 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`MHP Food, Al Kabeer,     Americana`}</p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          5240 $ /MT
        </p>
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="growth">
          <div className="h-[9.625px] relative shrink-0 w-[14px]">
            <div className="absolute inset-[0_0_-2.67%_-2.53%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3538 9.88233">
                <path d={svgPaths.p261a3980} fill="var(--stroke-0, #CD4747)" id="Vector 62" />
              </svg>
            </div>
          </div>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#cd4747] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            +0.4% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#fff3eb] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#e06a2b] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Moderate
          </p>
        </div>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute inset-[14.21%_8.33%_13.91%_8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-3.41px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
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

function ClipPathGroup9() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group9 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup9 />
      </div>
    </div>
  );
}

function Progress6() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f57f3a] flex-[1_0_0] min-h-px relative rounded-[99px] w-[32.28px]" data-name="Progress Bar" />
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
          7
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame6 />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Dairy /                    Milk Powder`}</p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            0402
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          New Zealand
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            32%
          </p>
          <Progress6 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Netherlands (24%)
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            9.2K
          </span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` `}</span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#f57f3a] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          40 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Al Ain Dairy, NFPC,                Almarai UAE`}</p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          3180 $ /MT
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
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#083] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            -2.6% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#fff3eb] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#e06a2b] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Moderate
          </p>
        </div>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 20.9998">
          <g id="Group">
            <path d={svgPaths.p17ab8700} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p32d9b700} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.pc2bb280} id="Vector_3" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p241d9800} id="Vector_4" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.69 9.3008H16.31" id="Vector_5" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p3a913800} id="Vector_6" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup10() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group10 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup10 />
      </div>
    </div>
  );
}

function Progress7() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#083] flex-[1_0_0] min-h-px relative rounded-[99px] w-[32.28px]" data-name="Progress Bar" />
      </div>
    </div>
  );
}

function Slot8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          8
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame7 />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Tea
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            9002
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Sri Lanka
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            48%
          </p>
          <Progress7 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`India (28%),             Kenya (18%)`}</p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            3.3K
          </span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` `}</span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#083] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          119 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Lipton UAE, Ahmad Tea ME, Brooke Bond
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          2950 $ /MT
        </p>
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="growth">
          <div className="h-[9.625px] relative shrink-0 w-[14px]">
            <div className="absolute inset-[0_0_-2.67%_-2.53%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3538 9.88233">
                <path d={svgPaths.p261a3980} fill="var(--stroke-0, #CD4747)" id="Vector 62" />
              </svg>
            </div>
          </div>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#cd4747] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            +1.9% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            High
          </p>
        </div>
      </div>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
          <g id="Group">
            <path d="M0.5 20.5H20.5" id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
            <path d={svgPaths.p3a19c00} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
            <path d={svgPaths.p2c5a0900} id="Vector_3" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
            <path d="M10.5 4.5V9.5" id="Vector_4" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
            <path d="M8 7H13" id="Vector_5" stroke="var(--stroke-0, #353434)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup11() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group11 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-[#d8e6ed] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup11 />
      </div>
    </div>
  );
}

function Progress8() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f57f3a] flex-[1_0_0] min-h-px relative rounded-[99px] w-[32.28px]" data-name="Progress Bar" />
      </div>
    </div>
  );
}

function Slot9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          9
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame8 />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Pharmaceuticals
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            3004
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          India
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            45%
          </p>
          <Progress8 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`China (28%),           Turkey (12%)`}</p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            2.2K
          </span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` `}</span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#cd4747] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          30 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Julphar, Gulf Pharmaceutical, Neopharma
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Pending
        </p>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex items-start justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            High
          </p>
        </div>
      </div>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup2}')` }} data-name="Group">
      <div className="absolute inset-[-2.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
          <g id="Group">
            <path d={svgPaths.p12514900} id="Vector" stroke="var(--stroke-0, #353434)" strokeLinecap="square" strokeMiterlimit="10" />
            <path d={svgPaths.pfd7b100} id="Vector_2" stroke="var(--stroke-0, #353434)" strokeLinecap="square" strokeMiterlimit="10" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup12() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group12 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-[#e8f0f3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Critical Goods">
        <ClipPathGroup12 />
      </div>
    </div>
  );
}

function Progress9() {
  return (
    <div className="bg-[#fff3eb] h-[4px] relative rounded-[99px] shrink-0 w-full" data-name="Progress">
      <div className="content-stretch flex flex-col items-start pr-[47px] relative size-full">
        <div className="bg-[#f57f3a] flex-[1_0_0] min-h-px relative rounded-[99px] w-[32.28px]" data-name="Progress Bar" />
      </div>
    </div>
  );
}

function Slot10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[38px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          10
        </p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[176px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <Frame9 />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Steel
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[92px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#d8e6ed] content-stretch flex gap-[8px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="Tags">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#7797a7] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            7208
          </p>
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[153px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#353434] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          China
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[124px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[104px]" data-name="Progress">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            35%
          </p>
          <Progress9 />
        </div>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[170px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#353434] text-[16px] tracking-[-0.48px] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`India (22%),          Japan (15%)`}</p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#353434] text-[0px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            63.0 K
          </span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{` `}</span>
          <span className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[24px] text-[#364153] text-[10.32px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            MT
          </span>
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[113px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#f57f3a] text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          35 days
        </p>
      </div>
      <div className="content-stretch flex h-[90px] items-center px-[8px] py-[16px] relative shrink-0 w-[193px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-px relative text-[#364153] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          Al Dahra, KRBL UAE, LuLu Group
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[130px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#364153] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          528 $ /MT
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
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[#083] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            +4.8% MoM
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] h-[90px] min-w-px relative" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] py-[16px] relative size-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#353434] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              —
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col h-[90px] items-start justify-center px-[8px] py-[16px] relative shrink-0 w-[99px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#aec9d6] border-b border-solid inset-0 pointer-events-none" />
        <div className="bg-[#fff3eb] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#e06a2b] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Moderate
          </p>
        </div>
      </div>
    </div>
  );
}

function TableContentContainer() {
  return (
    <div className="content-stretch flex flex-col h-[775px] items-start overflow-x-clip overflow-y-auto relative shrink-0 w-full" data-name="Table Content Container">
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot1 />
      </div>
      <div className="bg-[#f9fafa] content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot2 />
      </div>
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot3 />
      </div>
      <div className="bg-[#f9fafa] content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot4 />
      </div>
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot5 />
      </div>
      <div className="bg-[#f9fafa] content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot6 />
      </div>
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot7 />
      </div>
      <div className="bg-[#f9fafa] content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot8 />
      </div>
      <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot9 />
      </div>
      <div className="bg-[#f9fafa] content-stretch flex items-center relative shrink-0 w-full" data-name="Table Group">
        <Slot10 />
      </div>
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-x-clip overflow-y-auto relative w-[1561px]" data-name="Table">
      <div className="bg-white content-stretch flex items-center overflow-clip shrink-0 sticky top-0 w-full" data-name="Table Group">
        <Slot />
      </div>
      <TableContentContainer />
    </div>
  );
}

export default function MainContentContainer() {
  return (
    <div className="bg-[rgba(255,255,255,0.54)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[24px] relative rounded-[20px] size-full" data-name="Main Content Container">
      <SubheaderContainer />
      <Divider />
      <Table />
    </div>
  );
}