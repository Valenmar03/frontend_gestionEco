import { Link } from "react-router-dom";
import type { Sale } from "../../types";
import { formatCurrency, formatDate, translateType } from "../../helpers";

type Props = { sales: Sale[] };

export default function RecentSales({ sales }: Props) {
   const recent = sales.slice(0, 6);

   if (recent.length === 0) {
      return (
         <p className="text-sm text-gray-400 py-6 text-center">
            Sin ventas este mes
         </p>
      );
   }

   return (
      <div className="overflow-x-auto">
         <table className="w-full text-sm">
            <thead>
               <tr className="text-left text-gray-500 border-b border-gray-200">
                  <th className="pb-2 font-medium">Cliente</th>
                  <th className="pb-2 font-medium">Tipo</th>
                  <th className="pb-2 font-medium text-right">Total</th>
                  <th className="pb-2 font-medium text-right">Fecha</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {recent.map((sale) => (
                  <tr key={sale._id} className="hover:bg-gray-50 transition-colors">
                     <td className="py-2.5 pr-4 max-w-[140px] truncate font-medium text-gray-800">
                        <Link to={`/sales/${sale._id}`} className="hover:underline">
                           {sale.client.name}
                        </Link>
                     </td>
                     <td className="py-2.5 pr-4">
                        <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                           {translateType(sale.type)}
                        </span>
                     </td>
                     <td className="py-2.5 text-right font-semibold text-gray-800">
                        {formatCurrency(sale.total.gross)}
                     </td>
                     <td className="py-2.5 text-right text-gray-500">
                        {formatDate(sale.createdAt)}
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
         <div className="mt-3">
            <Link to="/sales" className="text-xs text-royal-purple-600 hover:underline">
               Ver todas las ventas →
            </Link>
         </div>
      </div>
   );
}
