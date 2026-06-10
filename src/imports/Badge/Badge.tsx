export default function Badge() {
  return (
    <div className="bg-[#faeded] content-stretch flex gap-[4px] items-center px-[12px] py-[4px] relative rounded-[9999px] size-full" data-name="Badge">
      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#cd4747] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Critical
      </p>
    </div>
  );
}