import { formatDecimal } from "../../helpers";
import type { Expense } from "../../types";
import { formatCurrency } from "../../helpers";

type Props = { expenses: Expense[] | undefined };

export default function ExpensesByCategory({ expenses }: Props) {
   if (!expenses || expenses.length === 0) {
      return (
         <p className="text-sm py-6 text-center text-stone-500">
            Sin costos fijos este mes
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
                     <span className="text-stone-700 capitalize">{category}</span>
                     <span className="font-medium text-stone-900 tabular-nums">
                        {formatCurrency(amount)}
                        <span className="text-stone-500 font-normal ml-1">
                           ({formatDecimal(pct, 0)}%)
                        </span>
                     </span>
                  </div>
                  <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                     <div
                        className="h-full bg-vida-loca-600 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                     />
                  </div>
               </div>
            );
         })}
      </div>
   );
}
