import { Link } from "react-router-dom";
import type { Expense } from "../../types";
import { formatCurrency } from "../../helpers";

type Props = { expenses: Expense[] | undefined };

export default function ExpensesByCategory({ expenses }: Props) {
   if (!expenses || expenses.length === 0) {
      return (
         <p className="text-sm text-gray-400 py-6 text-center">
            Sin gastos este mes
         </p>
      );
   }

   const byCategory = expenses.reduce<Record<string, number>>((acc, e) => {
      const cat = e.category || "Sin categoría";
      acc[cat] = (acc[cat] ?? 0) + e.amount;
      return acc;
   }, {});

   const total = expenses.reduce((acc, e) => acc + e.amount, 0);

   const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

   return (
      <div className="space-y-3">
         {sorted.map(([category, amount]) => {
            const pct = total > 0 ? (amount / total) * 100 : 0;
            return (
               <div key={category}>
                  <div className="flex justify-between text-sm mb-1">
                     <span className="text-gray-700 capitalize">{category}</span>
                     <span className="font-semibold text-gray-800">
                        {formatCurrency(amount)}
                        <span className="text-gray-400 font-normal ml-1">
                           ({pct.toFixed(0)}%)
                        </span>
                     </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                     <div
                        className="h-full bg-monza-500 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                     />
                  </div>
               </div>
            );
         })}
         <div className="pt-2">
            <Link to="/expenses" className="text-xs text-monza-600 hover:underline">
               Ver todos los gastos →
            </Link>
         </div>
      </div>
   );
}
