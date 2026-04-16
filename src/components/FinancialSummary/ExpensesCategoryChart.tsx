import {
   BarChart,
   Bar,
   XAxis,
   YAxis,
   CartesianGrid,
   Tooltip,
   Cell,
   ResponsiveContainer,
} from "recharts";
import type { Expense } from "../../types";
import { formatCurrency } from "../../helpers";

type Props = { expenses: Expense[] | undefined };

const COLORS = ["#e11d48", "#f97316", "#eab308", "#8b5cf6", "#06b6d4", "#10b981", "#64748b"];

export default function ExpensesCategoryChart({ expenses }: Props) {
   if (!expenses?.length)
      return <p className="text-sm text-gray-400 text-center py-8">Sin gastos este mes</p>;

   const byCategory = expenses.reduce<Record<string, number>>((acc, e) => {
      const cat = e.category || "Sin categoría";
      acc[cat] = (acc[cat] ?? 0) + e.amount;
      return acc;
   }, {});

   const data = Object.entries(byCategory)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => ({ name, value }));

   return (
      <ResponsiveContainer width="100%" height={220}>
         <BarChart data={data} layout="vertical" barCategoryGap="25%">
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
            <XAxis
               type="number"
               tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
               tick={{ fontSize: 11 }}
            />
            <YAxis
               type="category"
               dataKey="name"
               tick={{ fontSize: 12 }}
               width={100}
            />
            <Tooltip formatter={(v) => formatCurrency(Number(v ?? 0))} />
            <Bar dataKey="value" name="Monto" radius={[0, 4, 4, 0]}>
               {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
               ))}
            </Bar>
         </BarChart>
      </ResponsiveContainer>
   );
}
