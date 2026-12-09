import { Link } from "react-router-dom";
import type { Sale } from "../../types";
import { channelBadge } from "../Sales/channelBadge";
import { formatCurrency, formatDate, translateType } from "../../helpers";

type Props = { sales: Sale[] };

export default function RecentSales({ sales }: Props) {
   const recent = sales.slice(0, 6);

   if (recent.length === 0) {
      return (
         <p className="py-6 text-center text-sm text-stone-500">
            Sin ventas este mes
         </p>
      );
   }

   return (
      <div className="-mx-5 -my-5 overflow-x-auto">
         <table className="data-table">
            <thead>
               <tr>
                  <th>Cliente</th>
                  <th>Canal</th>
                  <th className="num">Total</th>
                  <th className="num">Fecha</th>
               </tr>
            </thead>
            <tbody>
               {recent.map((sale) => (
                  <tr key={sale._id}>
                     <td className="max-w-[180px] truncate">
                        <Link
                           to={`/sales/${sale._id}`}
                           className="font-medium text-stone-900 underline-offset-4 hover:text-vida-loca-800 hover:underline"
                        >
                           {sale.client.name}
                        </Link>
                     </td>
                     <td>
                        <span className={`badge ring-1 ${channelBadge[sale.type]}`}>
                           {translateType(sale.type)}
                        </span>
                     </td>
                     <td className="num font-medium text-stone-900">
                        {formatCurrency(sale.total.gross)}
                     </td>
                     <td className="num text-stone-500">{formatDate(sale.createdAt)}</td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   );
}
