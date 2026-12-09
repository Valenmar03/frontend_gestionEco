import {
   BarChart,
   Bar,
   XAxis,
   YAxis,
   CartesianGrid,
   Tooltip,
   Legend,
   ResponsiveContainer,
} from "recharts";
import type { saleByTypeTotal } from "../../api/SalesAPI";
import { formatCurrency } from "../../helpers";

type Props = { salesByType: saleByTypeTotal };

export default function SalesAnalyticsChart({ salesByType }: Props) {
   const data = [
      {
         canal: "Mayorista",
         Bruto: salesByType.wholesale.total.gross,
         Neto: salesByType.wholesale.total.net,
      },
      {
         canal: "Minorista",
         Bruto: salesByType.retail.total.gross,
         Neto: salesByType.retail.total.net,
      },
      {
         canal: "Mercado Libre",
         Bruto: salesByType.mercadoLibre.total.gross,
         Neto: salesByType.mercadoLibre.total.net,
      },
   ];

   const hasData = data.some((d) => d.Bruto > 0);
   if (!hasData)
      return (
         <p className="text-sm text-stone-400 text-center py-8">Sin ventas este mes</p>
      );

   return (
      <ResponsiveContainer width="100%" height={220}>
         <BarChart data={data} barGap={4} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="canal" tick={{ fontSize: 12 }} />
            <YAxis
               tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
               tick={{ fontSize: 11 }}
               width={48}
            />
            <Tooltip formatter={(v) => formatCurrency(Number(v ?? 0))} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="Bruto" fill="#3e6625" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Neto" fill="#a6d581" radius={[4, 4, 0, 0]} />
         </BarChart>
      </ResponsiveContainer>
   );
}
