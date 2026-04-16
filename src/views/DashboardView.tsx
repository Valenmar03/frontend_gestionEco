import {
   CurrencyDollarIcon,
   BanknotesIcon,
   ArrowTrendingUpIcon,
   ChartBarIcon,
   ShoppingCartIcon,
   ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import { useQuery } from "@tanstack/react-query";
import { useFinancialSummary } from "../hooks/useFinancialSummary";
import { getSalesByMonth } from "../api/SalesAPI";
import { getProducts } from "../api/productAPI";
import { formatCurrency } from "../helpers";
import KPICard from "../components/KPICard";
import Spinner from "../components/Spinner";
import SalesByTypeChart from "../components/Dashboard/SalesByTypeChart";
import StockAlert from "../components/Dashboard/StockAlert";
import RecentSales from "../components/Dashboard/RecentSales";
import ExpensesByCategory from "../components/Dashboard/ExpensesByCategory";

const MONTHS = [
   "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
   "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
   return (
      <div className="bg-white rounded-md shadow-sm border border-gray-100 p-5">
         <h2 className="text-base font-semibold text-gray-700 mb-4 border-b border-gray-100 pb-2">
            {title}
         </h2>
         {children}
      </div>
   );
}

export default function DashboardView() {
   const now = new Date();
   const month = now.getMonth() + 1;
   const year = now.getFullYear();

   const { data: summary, isLoading: loadingSummary } = useFinancialSummary(month, year);

   const { data: sales, isLoading: loadingSales } = useQuery({
      queryKey: ["sales", month, year],
      queryFn: () => getSalesByMonth(month, year),
   });

   const { data: products, isLoading: loadingProducts } = useQuery({
      queryKey: ["products"],
      queryFn: getProducts,
   });

   const cantVentas = summary?.salesByType
      ? Object.values(summary.salesByType).reduce((acc, { qty }) => acc + qty, 0)
      : 0;

   const lowStockCount = products?.filter((p) => p.stock <= 5).length ?? 0;

   return (
      <>
         {/* Header */}
         <div className="mb-8">
            <h1 className="text-4xl font-semibold text-gray-800">Gestión Ecorganico</h1>
            <p className="text-gray-500 mt-1">
               Resumen de {MONTHS[month - 1]} {year}
            </p>
         </div>

         {/* KPI Cards */}
         {loadingSummary ? (
            <div className="flex justify-center py-10">
               <Spinner />
            </div>
         ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
               <KPICard
                  label="Ventas brutas"
                  value={formatCurrency(summary?.totalIngresosBrutos ?? 0)}
                  icon={CurrencyDollarIcon}
                  borderColor="border-vida-loca-700"
                  textColor="text-vida-loca-700"
               />
               <KPICard
                  label="Ventas netas"
                  value={formatCurrency(summary?.totalIngresosNetos ?? 0)}
                  icon={ChartBarIcon}
                  borderColor="border-royal-purple-600"
                  textColor="text-royal-purple-600"
               />
               <KPICard
                  label="Gastos"
                  value={formatCurrency(summary?.totalGastos ?? 0)}
                  icon={BanknotesIcon}
                  borderColor="border-monza-600"
                  textColor="text-monza-600"
               />
               <KPICard
                  label="Ganancia neta"
                  value={formatCurrency(summary?.gananciaNeta ?? 0)}
                  icon={ArrowTrendingUpIcon}
                  borderColor={(summary?.gananciaNeta ?? 0) >= 0 ? "border-caribbean-green-600" : "border-red-500"}
                  textColor={(summary?.gananciaNeta ?? 0) >= 0 ? "text-caribbean-green-600" : "text-red-500"}
               />
            </div>
         )}

         {/* Secondary KPIs */}
         {!loadingSummary && !loadingProducts && (
            <div className="grid grid-cols-2 gap-5 mb-8">
               <div className="bg-white rounded-md shadow-sm border border-gray-100 p-4 flex items-center gap-4">
                  <ShoppingCartIcon className="size-8 text-royal-purple-400 shrink-0" />
                  <div>
                     <p className="text-xs text-gray-500 uppercase tracking-wide">Ventas este mes</p>
                     <p className="text-2xl font-bold text-gray-800">{cantVentas}</p>
                     {cantVentas > 0 && (
                        <p className="text-xs text-gray-400">
                           Ticket prom: {formatCurrency((summary?.totalIngresosBrutos ?? 0) / cantVentas)}
                        </p>
                     )}
                  </div>
               </div>
               <div className={`bg-white rounded-md shadow-sm border border-gray-100 p-4 flex items-center gap-4 ${lowStockCount > 0 ? "border-l-4 border-l-amber-400" : ""}`}>
                  <ExclamationTriangleIcon className={`size-8 shrink-0 ${lowStockCount > 0 ? "text-amber-400" : "text-gray-300"}`} />
                  <div>
                     <p className="text-xs text-gray-500 uppercase tracking-wide">Productos con stock bajo</p>
                     <p className={`text-2xl font-bold ${lowStockCount > 0 ? "text-amber-500" : "text-gray-400"}`}>
                        {lowStockCount}
                     </p>
                     <p className="text-xs text-gray-400">≤ 5 unidades</p>
                  </div>
               </div>
            </div>
         )}

         {/* Charts & Tables Row */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
            <Section title="Ventas por canal">
               {loadingSummary ? (
                  <div className="flex justify-center py-8"><Spinner /></div>
               ) : (
                  <SalesByTypeChart salesByType={summary!.salesByType!} />
               )}
            </Section>

            <Section title={`Alertas de stock${lowStockCount > 0 ? ` (${lowStockCount})` : ""}`}>
               {loadingProducts ? (
                  <div className="flex justify-center py-8"><Spinner /></div>
               ) : (
                  <StockAlert products={products ?? []} />
               )}
            </Section>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Section title="Últimas ventas del mes">
               {loadingSales ? (
                  <div className="flex justify-center py-8"><Spinner /></div>
               ) : (
                  <RecentSales sales={sales ?? []} />
               )}
            </Section>

            <Section title="Gastos por categoría">
               {loadingSummary ? (
                  <div className="flex justify-center py-8"><Spinner /></div>
               ) : (
                  <ExpensesByCategory expenses={summary?.expenses} />
               )}
            </Section>
         </div>
      </>
   );
}
