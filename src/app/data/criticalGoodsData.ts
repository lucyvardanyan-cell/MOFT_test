// Critical Goods — Harmonized System chapters monitored by the platform.
// Mock data, mirrors the MOFT Platform UI "Critical Goods V2" Figma design.

import type { TranslationKey } from "./translations";

export interface CriticalGood {
  id: number;
  /** Translation-dictionary key for the HS chapter range chip (e.g. "CH 01 - 05" / "ف 01 - 05"). */
  chapterKey: TranslationKey;
  /** Translation-dictionary key for the HS section / category name. */
  categoryKey: TranslationKey;
  /** Translation-dictionary key for the comma-separated commodities list. */
  commoditiesKey: TranslationKey;
}

export const CRITICAL_GOODS: CriticalGood[] = [
  { id: 1,  chapterKey: "chapter.01-05", categoryKey: "cg.cat.liveAnimals", commoditiesKey: "cg.com.liveAnimals" },
  { id: 2,  chapterKey: "chapter.06-14", categoryKey: "cg.cat.vegetable",   commoditiesKey: "cg.com.vegetable" },
  { id: 3,  chapterKey: "chapter.10",    categoryKey: "cg.cat.cereals",     commoditiesKey: "cg.com.cereals" },
  { id: 4,  chapterKey: "chapter.15",    categoryKey: "cg.cat.fats",        commoditiesKey: "cg.com.fats" },
  { id: 5,  chapterKey: "chapter.17",    categoryKey: "cg.cat.sugars",      commoditiesKey: "cg.com.sugars" },
  { id: 6,  chapterKey: "chapter.27",    categoryKey: "cg.cat.mineralFuel", commoditiesKey: "cg.com.mineralFuel" },
  { id: 7,  chapterKey: "chapter.28-38", categoryKey: "cg.cat.chemical",    commoditiesKey: "cg.com.chemical" },
  { id: 8,  chapterKey: "chapter.72-83", categoryKey: "cg.cat.baseMetals",  commoditiesKey: "cg.com.baseMetals" },
  { id: 9,  chapterKey: "chapter.84-85", categoryKey: "cg.cat.machinery",   commoditiesKey: "cg.com.machinery" },
  { id: 10, chapterKey: "chapter.86-89", categoryKey: "cg.cat.transport",   commoditiesKey: "cg.com.transport" },
];
