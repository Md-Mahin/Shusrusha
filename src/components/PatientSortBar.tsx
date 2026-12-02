import { ArrowDownWideNarrow, ArrowUpNarrowWide, MapPin, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export type PatientSortKey =
  | "default"
  | "price-asc"
  | "price-desc"
  | "distance"
  | "rating";

const SORT_OPTIONS: Record<
  PatientSortKey,
  { en: string; bn: string; icon?: typeof MapPin }
> = {
  default: { en: "Default", bn: "ডিফল্ট" },
  distance: { en: "Distance", bn: "দূরত্ব", icon: MapPin },
  "price-asc": { en: "Price: Low → High", bn: "মূল্য: কম → বেশি", icon: ArrowUpNarrowWide },
  "price-desc": { en: "Price: High → Low", bn: "মূল্য: বেশি → কম", icon: ArrowDownWideNarrow },
  rating: { en: "Rating", bn: "রেটিং", icon: Star },
};

interface PatientSortBarProps {
  value: PatientSortKey;
  onChange: (next: PatientSortKey) => void;
  options?: PatientSortKey[];
  ariaLabel?: string;
}

/** Shared compact sort pill group for Price, Distance, and Rating sorting in the Patient Portal. */
export default function PatientSortBar({
  value,
  onChange,
  options = ["default", "distance", "price-asc", "price-desc", "rating"],
  ariaLabel = "Sort options",
}: PatientSortBarProps) {
  const { t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t(ariaLabel)}
      className="flex flex-wrap items-center gap-1.5"
    >
      <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mr-0.5">
        {t("Sort:", "সাজান:")}
      </span>
      {options.map((key) => {
        const cfg = SORT_OPTIONS[key];
        const Icon = cfg.icon;
        const active = value === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 transition cursor-pointer ${
              active
                ? "bg-[#172D2A] text-white shadow-xs"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {Icon && <Icon size={11} aria-hidden="true" />}
            <span>{t(cfg.en, cfg.bn)}</span>
          </button>
        );
      })}
    </div>
  );
}
