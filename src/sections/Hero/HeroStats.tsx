
import {
  Code2,
  Layers,
  Zap,
} from "lucide-react";

const metrics = [
  {
    value: "4+",
    label: "Years Experience",
    icon: Code2,
  },
  {
    value: "5+",
    label: "Projects Delivered",
    icon: Layers,
  },
  {
    value: "~10s",
    label: "Load Time Improved",
    icon: Zap,
  },
];

export default function HeroStats() {
  return (
    <div className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3 sm:gap-4">
      {metrics.map(({ value, label, icon: Icon }, index) => (
        <div
          key={label}
          className={`flex items-center gap-4 ${
            index > 0 ? "sm:border-l sm:border-border sm:pl-6" : ""
          }`}
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface text-secondary">
            <Icon size={23} />
          </div>

          <div>
            <p className="text-2xl font-semibold tabular-nums text-primary">
              {value}
            </p>
            <p className="mt-0.5 text-xs text-text-secondary sm:text-sm">
              {label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
