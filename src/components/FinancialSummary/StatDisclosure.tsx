// components/StatDisclosure.tsx
import { ReactNode, useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { formatCurrency } from "../../helpers";

type Tone = "neutral" | "positive" | "negative";
const toneMap: Record<Tone, string> = {
   neutral: "text-stone-900",
   positive: "text-vida-loca-800",
   negative: "text-red-700",
};

type StatDisclosureProps = {
   title: string;
   value: number;
   tone?: Tone;
   children: ReactNode;
   format?: boolean;
};

export default function StatDisclosure({
   title,
   value,
   tone = "neutral",
   children,
   format = true,
}: StatDisclosureProps) {
   const [open, setOpen] = useState(false);

   return (
      <div
         className="panel self-start"
      >
         <button
            type="button"
            onClick={() => setOpen((s) => !s)}
            className="flex w-full items-center justify-between gap-3 rounded-xl px-5 py-4 text-left transition-colors hover:bg-stone-50"
            aria-expanded={open}
            aria-controls={`panel-${title}`}
         >
            <div className="text-left">
               <p className="text-sm text-stone-500">{title}</p>
               <p className={`mt-1 text-2xl font-semibold tracking-tight tabular-nums ${toneMap[tone]}`}>
                  {format ? formatCurrency(value) : value}
               </p>
            </div>
            <ChevronDownIcon
               className={`size-5 shrink-0 text-stone-400 transition-transform duration-200 ${
                  open ? "rotate-180" : ""
               }`}
               aria-hidden="true"
            />
         </button>

         <div
            id={`panel-${title}`}
            className={`overflow-hidden transition-all duration-300 ${
               open ? "max-h-[540px]" : "max-h-0"
            }`}
         >
            <div className="px-5 pb-4">
               <div className="border-t border-stone-200 pt-3 text-sm text-stone-700">
                  {children}
               </div>
            </div>
         </div>
      </div>
   );
}
