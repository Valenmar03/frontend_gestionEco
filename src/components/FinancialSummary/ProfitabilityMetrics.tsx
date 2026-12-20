import { formatDecimal } from "../../helpers";
import { formatCurrency } from "../../helpers";

type Props = {
   totalBruto: number;
   totalNeto: number;
   totalGastos: number;
   gananciaNeta: number;
   cantVentas: number;
};

type MetricProps = {
   label: string;
   value: string;
   sub?: string;
   highlight?: "green" | "red" | "neutral";
};

function Metric({ label, value, sub, highlight = "neutral" }: MetricProps) {
   const color =
      highlight === "green" ? "text-vida-loca-800" :
      highlight === "red"   ? "text-red-700" :
      "text-stone-800";
   return (
      <div className="bg-stone-50 rounded-lg p-4 flex flex-col gap-1">
         <p className="text-sm text-stone-500">{label}</p>
         <p className={`text-xl font-semibold tabular-nums ${color}`}>{value}</p>
         {sub && <p className="text-xs text-stone-500">{sub}</p>}
      </div>
   );
}

export default function ProfitabilityMetrics({
   totalBruto,
   totalNeto,
   totalGastos,
   gananciaNeta,
   cantVentas,
}: Props) {
   const margenBruto   = totalBruto > 0 ? (totalNeto / totalBruto) * 100 : 0;
   const margenNeto    = totalBruto > 0 ? (gananciaNeta / totalBruto) * 100 : 0;
   const ratioGastos   = totalBruto > 0 ? (totalGastos / totalBruto) * 100 : 0;
   const ticketPromedio = cantVentas > 0 ? totalBruto / cantVentas : 0;
   const costoPromedio  = cantVentas > 0 ? totalGastos / cantVentas : 0;

   return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
         <Metric
            label="Margen bruto"
            value={`${formatDecimal(margenBruto, 1)}%`}
            sub="(Neto / Bruto)"
            highlight={margenBruto >= 20 ? "green" : "red"}
         />
         <Metric
            label="Margen neto"
            value={`${formatDecimal(margenNeto, 1)}%`}
            sub="(Ganancia / Bruto)"
            highlight={margenNeto >= 0 ? "green" : "red"}
         />
         <Metric
            label="Ratio gastos"
            value={`${formatDecimal(ratioGastos, 1)}%`}
            sub="(Gastos / Ingresos)"
            highlight={ratioGastos <= 30 ? "green" : ratioGastos <= 60 ? "neutral" : "red"}
         />
         <Metric
            label="Ticket promedio"
            value={formatCurrency(ticketPromedio)}
            sub={`sobre ${cantVentas} venta${cantVentas !== 1 ? "s" : ""}`}
         />
         <Metric
            label="Gasto por venta"
            value={formatCurrency(costoPromedio)}
            sub="gastos / cant. ventas"
         />
         <Metric
            label="Ganancia neta"
            value={formatCurrency(gananciaNeta)}
            highlight={gananciaNeta >= 0 ? "green" : "red"}
         />
      </div>
   );
}
