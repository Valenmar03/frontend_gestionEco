import { formatDecimal } from "../../helpers";
import type { saleByTypeTotal } from "../../api/SalesAPI";
import { formatCurrency } from "../../helpers";

type Props = { salesByType: saleByTypeTotal; totalBruto: number };

type Row = {
   label: string;
   qty: number;
   bruto: number;
   neto: number;
};

function pct(part: number, total: number) {
   if (total === 0) return "—";
   return `${formatDecimal((part / total) * 100, 1)}%`;
}

function MarginBadge({ value }: { value: number }) {
   const color =
      value >= 30 ? "text-vida-loca-800 bg-vida-loca-50" :
      value >= 15 ? "text-amber-800 bg-amber-50" :
      "text-red-700 bg-red-50";
   return (
      <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${color}`}>
         {formatDecimal(value, 1)}%
      </span>
   );
}

export default function MarginsTable({ salesByType, totalBruto }: Props) {
   const rows: Row[] = [
      { label: "Mayorista",     qty: salesByType.wholesale.qty,     bruto: salesByType.wholesale.total.gross,     neto: salesByType.wholesale.total.net },
      { label: "Minorista",     qty: salesByType.retail.qty,        bruto: salesByType.retail.total.gross,        neto: salesByType.retail.total.net },
      { label: "Mercado Libre", qty: salesByType.mercadoLibre.qty,  bruto: salesByType.mercadoLibre.total.gross,  neto: salesByType.mercadoLibre.total.net },
   ];

   const totalNeto = rows.reduce((a, r) => a + r.neto, 0);
   const totalQty  = rows.reduce((a, r) => a + r.qty, 0);

   return (
      <div className="overflow-x-auto">
         <table className="w-full text-sm">
            <thead>
               <tr className="text-left text-stone-500 border-b border-stone-200">
                  <th className="pb-2 font-medium">Canal</th>
                  <th className="pb-2 font-medium text-center">Ventas</th>
                  <th className="pb-2 font-medium text-right">Bruto</th>
                  <th className="pb-2 font-medium text-right">Neto</th>
                  <th className="pb-2 font-medium text-right">Margen</th>
                  <th className="pb-2 font-medium text-right">% del total</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
               {rows.map((r) => {
                  const margin = r.bruto > 0 ? (r.neto / r.bruto) * 100 : 0;
                  return (
                     <tr key={r.label} className="hover:bg-stone-50">
                        <td className="py-2.5 font-medium text-stone-800">{r.label}</td>
                        <td className="py-2.5 text-center text-stone-600">{r.qty}</td>
                        <td className="py-2.5 text-right text-stone-700">{formatCurrency(r.bruto)}</td>
                        <td className="py-2.5 text-right text-stone-700">{formatCurrency(r.neto)}</td>
                        <td className="py-2.5 text-right">
                           {r.bruto > 0 ? <MarginBadge value={margin} /> : <span className="text-stone-300">—</span>}
                        </td>
                        <td className="py-2.5 text-right text-stone-500">{pct(r.bruto, totalBruto)}</td>
                     </tr>
                  );
               })}
            </tbody>
            <tfoot className="border-t-2 border-stone-300">
               <tr className="font-semibold text-stone-800">
                  <td className="pt-2.5">Total</td>
                  <td className="pt-2.5 text-center">{totalQty}</td>
                  <td className="pt-2.5 text-right">{formatCurrency(totalBruto)}</td>
                  <td className="pt-2.5 text-right">{formatCurrency(totalNeto)}</td>
                  <td className="pt-2.5 text-right">
                     {totalBruto > 0 ? <MarginBadge value={(totalNeto / totalBruto) * 100} /> : "—"}
                  </td>
                  <td className="pt-2.5 text-right text-stone-400">100%</td>
               </tr>
            </tfoot>
         </table>
      </div>
   );
}
