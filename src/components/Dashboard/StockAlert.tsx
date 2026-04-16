import { Link } from "react-router-dom";
import type { Product } from "../../types";
import { ExclamationTriangleIcon, CheckCircleIcon } from "@heroicons/react/24/solid";

const LOW_STOCK_THRESHOLD = 5;

type Props = { products: Product[] };

export default function StockAlert({ products }: Props) {
   const sorted = [...products].sort((a, b) => a.stock - b.stock);
   const lowStock = sorted.filter((p) => p.stock <= LOW_STOCK_THRESHOLD);

   const label = (p: Product) =>
      `${p.type} x ${p.weight}${p.haveWeight ? "Kg" : "mL"}`;

   if (lowStock.length === 0) {
      return (
         <div className="flex flex-col items-center justify-center gap-2 py-8 text-caribbean-green-600">
            <CheckCircleIcon className="size-10" />
            <p className="text-sm font-medium">Stock OK en todos los productos</p>
         </div>
      );
   }

   return (
      <div className="flex flex-col gap-2">
         <ul className="divide-y divide-gray-100 overflow-y-auto max-h-52">
            {lowStock.map((p) => (
               <li key={p._id} className="flex items-center justify-between py-2.5 gap-4">
                  <div className="flex items-center gap-2 min-w-0">
                     <ExclamationTriangleIcon
                        className={`size-5 shrink-0 ${p.stock === 0 ? "text-red-500" : "text-amber-400"}`}
                     />
                     <span className="text-sm text-gray-700 truncate">{label(p)}</span>
                  </div>
                  <span
                     className={`text-sm font-bold shrink-0 ${
                        p.stock === 0 ? "text-red-600" : "text-amber-500"
                     }`}
                  >
                     {p.stock} uds
                  </span>
               </li>
            ))}
         </ul>
         <Link
            to="/stock-management"
            className="text-xs text-orange-500 hover:underline"
         >
            Ir a Control de Stock →
         </Link>
      </div>
   );
}
