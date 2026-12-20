// components/FinancialSummary.tsx
import { formatCurrency } from "../../helpers";
import { useFinancialSummary } from "../../hooks/useFinancialSummary";
import { FinancialSummarySkeleton } from "../ui/Skeleton";
import { ExpensesList } from "./ExpenseList";
import { SalesList } from "./SaleList";
import StatDisclosure from "./StatDisclosure";
import SalesAnalyticsChart from "./SalesAnalyticsChart";
import MarginsTable from "./MarginsTable";
import ExpensesCategoryChart from "./ExpensesCategoryChart";
import ProfitabilityMetrics from "./ProfitabilityMetrics";

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
   return (
      <section className="panel">
         <h3 className="border-b border-stone-200 px-5 py-3.5 text-[0.95rem] font-semibold text-stone-900">
            {title}
         </h3>
         <div className="p-5">{children}</div>
      </section>
   );
}

export default function FinancialSummary({ date }: { date: string }) {
   const [year, month] = date.split("-");

   const { data, isLoading, error } = useFinancialSummary(+month, +year);

   if (isLoading) return <FinancialSummarySkeleton />;
   if (error || !data)
      return <p className="panel p-6 text-red-600">Error al cargar el resumen</p>;

   const { totalIngresosBrutos, totalIngresosNetos, totalGastos, gananciaNeta, salesByType, expenses } = data;

   const cantVentas = Object.values(salesByType!).reduce(
      (acc, { qty }) => acc + qty,
      0
   );

   return (
      <div className="space-y-6">

         {/* Stat disclosures existentes */}
         <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatDisclosure title="Ingresos brutos" value={totalIngresosBrutos}>
               {cantVentas === 0 ? (
                  <p className="text-sm">No hay ventas este mes.</p>
               ) : (
                  <SalesList sales={salesByType!} type="gross" />
               )}
            </StatDisclosure>

            <StatDisclosure title="Ingresos netos" value={totalIngresosNetos}>
               {cantVentas === 0 ? (
                  <p className="text-sm">No hay ventas este mes.</p>
               ) : (
                  <SalesList sales={salesByType!} type="net" />
               )}
            </StatDisclosure>

            <StatDisclosure title="Gastos del mes" value={totalGastos}>
               <ExpensesList expenses={expenses} />
            </StatDisclosure>

            <StatDisclosure
               title="Ganancia neta"
               value={gananciaNeta}
               tone={gananciaNeta >= 0 ? "positive" : "negative"}
            >
               <div className="space-y-1">
                  <p>
                     <span className="font-semibold">Ingresos:</span>{" "}
                     {formatCurrency(totalIngresosBrutos)}
                  </p>
                  <p>
                     <span className="font-semibold">Gastos:</span>{" "}
                     {formatCurrency(totalGastos)}
                  </p>
                  <p className="border-t pt-2">
                     <span className="font-semibold">Ganancia Neta:</span>{" "}
                     {formatCurrency(gananciaNeta)}
                  </p>
               </div>
            </StatDisclosure>

            <StatDisclosure title="Ventas del mes" value={totalIngresosBrutos}>
               <ul className="list-disc pl-5">
                  <li>Cantidad de ventas: <b>{cantVentas}</b></li>
                  <li>
                     Ticket promedio:{" "}
                     <b>{formatCurrency(cantVentas ? totalIngresosBrutos / cantVentas : 0)}</b>
                  </li>
               </ul>
            </StatDisclosure>
         </div>

         {/* Métricas de rentabilidad */}
         <SectionCard title="Métricas de rentabilidad">
            <ProfitabilityMetrics
               totalBruto={totalIngresosBrutos}
               totalNeto={totalIngresosNetos}
               totalGastos={totalGastos}
               gananciaNeta={gananciaNeta}
               cantVentas={cantVentas}
            />
         </SectionCard>

         {/* Ventas por canal + márgenes */}
         <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <SectionCard title="Ventas brutas vs netas por canal">
               <SalesAnalyticsChart salesByType={salesByType!} />
            </SectionCard>

            <SectionCard title="Márgenes por canal">
               <MarginsTable salesByType={salesByType!} totalBruto={totalIngresosBrutos} />
            </SectionCard>
         </div>

         {/* Gastos por categoría */}
         <SectionCard title="Gastos por categoría">
            <ExpensesCategoryChart expenses={expenses} />
         </SectionCard>

      </div>
   );
}
