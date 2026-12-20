import type { Product } from "../../types";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { isLowStock } from "../../helpers";


type Props = { products: Product[] };

export default function StockAlert({ products }: Props) {
   const sorted = [...products].sort((a, b) => a.stock - b.stock);
   const lowStock = sorted.filter((p) => isLowStock(p.stock));

   const label = (p: Product) =>
      `${p.type} x ${p.weight} ${p.haveWeight ? "kg" : "mL"}`;

   if (lowStock.length === 0) {
      return (
         <div className="flex flex-col items-center justify-center gap-2 py-8 text-vida-loca-700">
            <CheckCircleIcon className="size-8" />
            <p className="text-sm font-medium">Todos los productos tienen stock</p>
         </div>
      );
   }

   return (
      <ul className="-my-2 max-h-56 divide-y divide-stone-100 overflow-y-auto">
         {lowStock.map((p) => (
            <li key={p._id} className="flex items-center justify-between gap-4 py-2.5">
               <span className="truncate text-[0.95rem] text-stone-800">{label(p)}</span>
               <span
                  className={`badge shrink-0 tabular-nums ring-1 ${
                     p.stock === 0
                        ? "bg-red-50 text-red-700 ring-red-600/15"
                        : "bg-amber-50 text-amber-800 ring-amber-600/20"
                  }`}
               >
                  {p.stock === 0 ? "Agotado" : `${p.stock} u.`}
               </span>
            </li>
         ))}
      </ul>
   );
}
