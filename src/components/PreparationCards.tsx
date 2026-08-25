import { Check, Clock3, Droplets, Pill, Wine } from "lucide-react";
import { AnimatedContainer } from "@/components/ui";

const icons = [Clock3, Droplets, Wine, Pill];
export default function PreparationCards({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => {
        const Icon = icons[index % icons.length];
        return (
          <AnimatedContainer
            key={item}
            delay={index * 0.05}
            className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-600">
              <Icon size={17} />
            </span>
            <span className="text-sm leading-6 text-slate-600">{item}</span>
            <Check size={15} className="ml-auto mt-1 shrink-0 text-teal-500" />
          </AnimatedContainer>
        );
      })}
    </div>
  );
}
