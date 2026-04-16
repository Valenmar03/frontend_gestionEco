// components/FinancialSummary.tsx
import { formatCurrency } from "../../helpers";
import { useFinancialSummary } from "../../hooks/useFinancialSummary";
import Spinner from "../Spinner";
import { ExpensesList } from "./ExpenseList";
import { SalesList } from "./SaleList";
import StatDisclosure from "./StatDisclosure";
import SalesAnalyticsChart from "./SalesAnalyticsChart";
import MarginsTable from "./MarginsTable";
import ExpensesCategoryChart from "./ExpensesCategoryChart";
import ProfitabilityMetrics from "./ProfitabilityMetrics";

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
   return (
      <div className="bg-white rounded-xl shadow border border-black/5 p-5">
         <h3 className="text-base font-semibold text-gray-700 mb-4 border-b border-gray-100 pb-2">
            {title}
         </h3>
         {children}
      </div>
   );
}

export default function FinancialSummary({ date }: { date: string }) {
   const [year, month] = date.split("-");

   const { data, isLoading, error } = useFinancialSummary(+month, +year);

   if (isLoading) return <Spinner />;
   if (error || !data) return <p>Error al cargar</p>;

   const { totalIngresosBrutos, totalIngresosNetos, totalGastos, gananciaNeta, salesByType, expenses } = data;

   const cantVentas = Object.values(salesByType!).reduce(
      (acc, { qty }) => acc + qty,
      0
   );

   return (
      <div className="space-y-6 mt-6">

         {/* Stat disclosures existentes */}
         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            <StatDisclosure title="Ingresos Brutos" value={totalIngresosBrutos} tone="blue">
               {cantVentas === 0 ? (
                  <p className="text-sm">No hay ventas este mes.</p>
               ) : (
                  <SalesList sales={salesByType!} type="gross" />
               )}
            </StatDisclosure>

            <StatDisclosure title="Ingresos Netos" value={totalIngresosNetos} tone="green">
               {cantVentas === 0 ? (
                  <p className="text-sm">No hay ventas este mes.</p>
               ) : (
                  <SalesList sales={salesByType!} type="net" />
               )}
            </StatDisclosure>

            <StatDisclosure title="Gastos Mensuales" value={totalGastos} tone="red">
               <ExpensesList expenses={expenses} />
            </StatDisclosure>

            <StatDisclosure
               title="Ganancia Neta"
               value={gananciaNeta}
               tone={gananciaNeta >= 0 ? "green" : "red"}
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

            <StatDisclosure title="Cantidad de Ventas" value={cantVentas} tone="purple" format={false}>
               <ul className="list-disc pl-5">
                  <li>Total de ventas: <b>{cantVentas}</b></li>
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
         <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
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
