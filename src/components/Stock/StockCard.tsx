import { Product } from "../../types";
import { isLowStock } from "../../helpers";
import { useLocation, useNavigate } from "react-router-dom";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/20/solid";

function StockBadge({ stock }: { stock: number }) {
   if (stock === 0)
      return (
         <span className="badge bg-red-50 text-red-700 ring-1 ring-red-600/15">
            <span className="size-1.5 rounded-full bg-red-500" aria-hidden="true" />
            Agotado
         </span>
      );
   if (isLowStock(stock))
      return (
         <span className="badge bg-amber-50 text-amber-800 ring-1 ring-amber-600/20">
            <span className="size-1.5 rounded-full bg-amber-500" aria-hidden="true" />
            Poco stock
         </span>
      );
   return (
      <span className="badge bg-vida-loca-50 text-vida-loca-800 ring-1 ring-vida-loca-700/15">
         <span className="size-1.5 rounded-full bg-vida-loca-500" aria-hidden="true" />
         Disponible
      </span>
   );
}

export default function StockCard(product: Product) {
   const navigate = useNavigate();
   const location = useLocation();

   const { _id, type, weight, stock, haveWeight } = product;
   return (
      <tr>
         <td className="sticky-col font-medium text-stone-900">
            {type} x {weight} {haveWeight ? "kg" : "mL"}
         </td>
         <td className="num font-semibold text-stone-900">{stock}</td>
         <td>
            <StockBadge stock={stock} />
         </td>
         <td className="text-right">
            <button
               type="button"
               className="btn btn-secondary px-3 py-1.5 text-sm"
               onClick={() => {
                  navigate(location.pathname + `?productId=${_id}`);
               }}
            >
               <AdjustmentsHorizontalIcon className="size-4 text-stone-500" />
               Corregir stock
            </button>
         </td>
      </tr>
   );
}
