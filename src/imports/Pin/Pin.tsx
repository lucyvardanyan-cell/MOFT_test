function Info() {
  return (
    <div className="bg-[rgba(255,255,255,0.6)] content-stretch flex gap-[6px] items-start overflow-clip p-[8px] relative rounded-[28px] shrink-0" data-name="Info">
      <div className="flex flex-col font-['Noto_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#353434] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[1.5]">Red Sea Shipping Threat</p>
      </div>
      <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div className="bg-[#cd4747] relative rounded-[2px] shrink-0 size-[4px]" data-name="dot" />
        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          High
        </p>
      </div>
    </div>
  );
}

export default function Pin() {
  return (
    <div className="content-stretch drop-shadow-[0px_140.831px_56.332px_rgba(140,178,196,0.21),0px_58.836px_23.534px_rgba(140,178,196,0.15),0px_31.456px_12.583px_rgba(140,178,196,0.13),0px_17.634px_7.054px_rgba(140,178,196,0.1),0px_9.365px_3.746px_rgba(140,178,196,0.08),0px_3.897px_1.559px_rgba(140,178,196,0.06)] flex flex-col items-center relative size-full" data-name="Pin">
      <Info />
    </div>
  );
}