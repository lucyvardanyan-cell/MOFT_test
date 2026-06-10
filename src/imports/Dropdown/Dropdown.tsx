import svgPaths from "./svg-m7yqwsnl6x";

function FieldBox() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px relative rounded-[16px] w-full" data-name="field-box">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="flex-[1_0_0] font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[#353434] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            Australia
          </p>
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[16px]" data-name="chevron">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
              <div className="absolute inset-[30.02%_13.89%_34.17%_13.89%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5567 5.73001">
                  <path d={svgPaths.p3682f380} fill="var(--fill-0, #C39136)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#c39136] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function DropdownTrigger() {
  return (
    <div className="content-stretch flex flex-col h-[44px] items-start relative shrink-0 w-full" data-name="dropdown/trigger">
      <FieldBox />
    </div>
  );
}

function LabelStack() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="label-stack">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#353434] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Australia
      </p>
    </div>
  );
}

function LabelStack1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="label-stack">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#353434] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Brazil
      </p>
    </div>
  );
}

function LabelStack2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="label-stack">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#353434] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Canada
      </p>
    </div>
  );
}

function LabelStack3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="label-stack">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#353434] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        China
      </p>
    </div>
  );
}

function LabelStack4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-name="label-stack">
      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#cfcfcf] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        India
      </p>
    </div>
  );
}

function List() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 w-[224px]" data-name="list">
      <div className="bg-[rgba(0,0,0,0)] relative rounded-[8px] shrink-0 w-full" data-name="item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <LabelStack />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(0,0,0,0)] relative rounded-[8px] shrink-0 w-full" data-name="item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <LabelStack1 />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(0,0,0,0)] relative rounded-[8px] shrink-0 w-full" data-name="item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <LabelStack2 />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(0,0,0,0)] relative rounded-[8px] shrink-0 w-full" data-name="item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <LabelStack3 />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(0,0,0,0)] opacity-40 relative rounded-[8px] shrink-0 w-full" data-name="item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <LabelStack4 />
          </div>
        </div>
      </div>
    </div>
  );
}

function DropdownMenu() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_4px_8px_rgba(53,52,52,0.14)] flex flex-col gap-[4px] items-start left-0 p-[8px] rounded-[16px] top-[48px] w-[240px]" data-name="dropdown/menu">
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <List />
    </div>
  );
}

export default function Dropdown() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative size-full" data-name="Dropdown">
      <DropdownTrigger />
      <DropdownMenu />
    </div>
  );
}