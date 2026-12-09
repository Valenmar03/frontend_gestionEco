import { Link, useNavigate } from "react-router-dom";
import { formatCurrency, formatDate, translateType } from "../../helpers";
import { Sale } from "../../types";

export const channelBadge: Record<Sale["type"], string> = {
   wholesale: "bg-vida-loca-50 text-vida-loca-800 ring-vida-loca-700/15",
   retail: "bg-sapphire-50 text-sapphire-800 ring-sapphire-700/15",
   mercadoLibre: "bg-amber-50 text-amber-800 ring-amber-600/20",
};

/** Fila de la tabla de ventas: toda la fila lleva al detalle. */
export default function SalesCard({ sale }: { sale: Sale }) {
   const navigate = useNavigate();
   const [first, ...rest] = sale.products;

   return (
      <tr
         className="cursor-pointer"
         onClick={() => navigate(`/sales/${sale._id}`)}
      >
         <td className="sticky-col">
            <Link
               to={`/sales/${sale._id}`}
               className="font-medium text-stone-900 hover:text-vida-loca-800 hover:underline underline-offset-4"
               onClick={(e) => e.stopPropagation()}
            >
               {sale.client.name}
            </Link>
            <span className="mt-0.5 block text-xs text-stone-500 tabular-nums sm:hidden">
               {formatDate(sale.createdAt)} · {translateType(sale.type)}
            </span>
         </td>
         <td className="hidden tabular-nums text-stone-600 sm:table-cell">{formatDate(sale.createdAt)}</td>
         <td className="hidden sm:table-cell">
            <span className={`badge ring-1 ${channelBadge[sale.type]}`}>
               {translateType(sale.type)}
            </span>
         </td>
         <td className="hidden text-stone-700 md:table-cell">
            {first && (
               <>
                  {first.product}{" "}
                  <span className="text-stone-500 tabular-nums">× {first.quantity}</span>
               </>
            )}
            {rest.length > 0 && (
               <span className="ml-1.5 text-xs text-stone-500">
                  +{rest.length} más
               </span>
            )}
         </td>
         <td className="num hidden text-stone-600 md:table-cell">{formatCurrency(sale.total.net)}</td>
         <td className="num font-semibold text-stone-900">{formatCurrency(sale.total.gross)}</td>
      </tr>
   );
}
