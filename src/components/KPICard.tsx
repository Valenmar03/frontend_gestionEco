import type { ComponentType, SVGProps } from "react";

type Props = {
   label: string;
   value: string;
   icon: ComponentType<SVGProps<SVGSVGElement>>;
   borderColor: string;
   textColor: string;
};

export default function KPICard({ label, value, icon: Icon, borderColor, textColor }: Props) {
   return (
      <div className={`bg-white rounded-md shadow-xl border-l-4 ${borderColor} p-6 flex items-center gap-5`}>
         <Icon className={`size-10 ${textColor} shrink-0`} />
         <div>
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">{label}</p>
            <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
         </div>
      </div>
   );
}
