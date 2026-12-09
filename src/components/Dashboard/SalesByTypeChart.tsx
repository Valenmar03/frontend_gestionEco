import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { saleByTypeTotal } from "../../api/SalesAPI";
import { formatCurrency } from "../../helpers";

type Props = { salesByType: saleByTypeTotal };

const ENTRIES = [
   { key: "wholesale" as const, label: "Mayorista", color: "#3e6625" },
   { key: "retail" as const, label: "Minorista", color: "#417ccf" },
   { key: "mercadoLibre" as const, label: "Mercado Libre", color: "#d97706" },
];

export default function SalesByTypeChart({ salesByType }: Props) {
   const data = ENTRIES.map(({ key, label, color }) => ({
      name: label,
      value: salesByType[key].total.gross,
      qty: salesByType[key].qty,
      color,
   })).filter((d) => d.value > 0);

   if (data.length === 0) {
      return (
         <div className="flex h-40 items-center justify-center text-sm text-stone-500">
            Sin ventas este mes
         </div>
      );
   }

   return (
      <ResponsiveContainer width="100%" height={240}>
         <PieChart>
            <Pie
               data={data}
               cx="50%"
               cy="50%"
               innerRadius={60}
               outerRadius={95}
               paddingAngle={2}
               stroke="#fff"
               strokeWidth={2}
               dataKey="value"
            >
               {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
               ))}
            </Pie>
            <Tooltip
               formatter={(value) => formatCurrency(Number(value ?? 0))}
               labelFormatter={(label) => `${label}`}
            />
            <Legend
               iconType="circle"
               iconSize={8}
               wrapperStyle={{ fontSize: 13, color: "#57534e" }}
               formatter={(value, entry: any) =>
                  `${value} (${entry.payload.qty} vta${entry.payload.qty !== 1 ? "s" : ""})`
               }
            />
         </PieChart>
      </ResponsiveContainer>
   );
}
