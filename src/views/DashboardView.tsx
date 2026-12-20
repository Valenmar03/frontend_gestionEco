import { Link } from "react-router-dom";
import { ArrowRightIcon, PlusIcon } from "@heroicons/react/20/solid";
import PageHeader from "../components/ui/PageHeader";
import { useQuery } from "@tanstack/react-query";
import { useFinancialSummary } from "../hooks/useFinancialSummary";
import { getSalesByMonth } from "../api/SalesAPI";
import { getProducts } from "../api/productAPI";
import { formatCurrency, isLowStock } from "../helpers";
import {
   BadgeListSkeleton,
   BarsSkeleton,
   DonutSkeleton,
   SectionTableSkeleton,
   StatRowSkeleton,
} from "../components/ui/Skeleton";
import SalesByTypeChart from "../components/Dashboard/SalesByTypeChart";
import StockAlert from "../components/Dashboard/StockAlert";
import RecentSales from "../components/Dashboard/RecentSales";
import ExpensesByCategory from "../components/Dashboard/ExpensesByCategory";

const MONTHS = [
   "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
   "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

function Section({
   title,
   action,
   children,
}: {
   title: string;
   action?: { to: string; label: string };
   children: React.ReactNode;
}) {
   return (
      <section className="panel flex flex-col">
         <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-5 py-3.5">
            <h2 className="text-[0.95rem] font-semibold text-stone-900">{title}</h2>
            {action && (
               <Link
                  to={action.to}
                  className="inline-flex items-center gap-1 text-sm font-medium text-vida-loca-800 underline-offset-4 hover:underline"
               >
                  {action.label}
                  <ArrowRightIcon className="size-3.5" />
               </Link>
            )}
         </div>
         <div className="flex-1 p-5">{children}</div>
      </section>
   );
}

function Stat({
   label,
   value,
   hint,
   tone = "default",
}: {
   label: string;
   value: string;
   hint?: string;
   tone?: "default" | "positive" | "negative";
}) {
   const color =
      tone === "positive"
         ? "text-vida-loca-800"
         : tone === "negative"
         ? "text-red-700"
         : "text-stone-900";
   return (
      <div className="px-5 py-4">
         <p className="text-sm text-stone-500">{label}</p>
         <p className={`mt-1 text-2xl font-semibold tracking-tight tabular-nums ${color}`}>
            {value}
         </p>
         {hint && <p className="mt-0.5 text-xs text-stone-500 tabular-nums">{hint}</p>}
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

   const lowStockCount = products?.filter((p) => isLowStock(p.stock)).length ?? 0;

   const ganancia = summary?.gananciaNeta ?? 0;
   return (
      <>
         <PageHeader
            title="Inicio"
            description={`Resumen de ${MONTHS[month - 1].toLowerCase()} ${year}`}
            actions={
               <Link to="/sales/add-sale" className="btn btn-primary w-full sm:w-auto">
                  <PlusIcon className="size-5" />
                  Nueva venta
               </Link>
            }
         />

         {loadingSummary ? (
            <StatRowSkeleton />
         ) : (
            <div className="panel mb-6 grid grid-cols-1 gap-px overflow-hidden bg-stone-200 sm:grid-cols-2 xl:grid-cols-4 [&>*]:bg-white">
               <Stat
                  label="Ventas brutas"
                  value={formatCurrency(summary?.totalIngresosBrutos ?? 0)}
                  hint={
                     cantVentas > 0
                        ? `${cantVentas} ventas · ticket prom. ${formatCurrency(
                             (summary?.totalIngresosBrutos ?? 0) / cantVentas
                          )}`
                        : "Sin ventas este mes"
                  }
               />
               <Stat
                  label="Ventas netas"
                  value={formatCurrency(summary?.totalIngresosNetos ?? 0)}
               />
               <Stat
                  label="Costos fijos"
                  value={formatCurrency(summary?.totalGastos ?? 0)}
                  hint={`${summary?.expenses?.length ?? 0} costos fijos cargados`}
               />
               <Stat
                  label="Ganancia neta"
                  value={formatCurrency(ganancia)}
                  hint="Ventas netas menos costos fijos"
                  tone={ganancia >= 0 ? "positive" : "negative"}
               />
            </div>
         )}

         <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Section title="Ventas por canal">
               {loadingSummary ? <DonutSkeleton /> : <SalesByTypeChart salesByType={summary!.salesByType!} />}
            </Section>

            <Section
               title={`Stock bajo${lowStockCount > 0 ? ` (${lowStockCount})` : ""}`}
               action={{ to: "/stock-management", label: "Control de stock" }}
            >
               {loadingProducts ? <BadgeListSkeleton /> : <StockAlert products={products ?? []} />}
            </Section>
         </div>

         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Section
               title="Últimas ventas del mes"
               action={{ to: "/sales", label: "Ver todas" }}
            >
               {loadingSales ? (
                  <SectionTableSkeleton
                     columns={[
                        { label: "Cliente", kind: "strong" },
                        { label: "Canal", kind: "badge" },
                        { label: "Total", kind: "num" },
                        { label: "Fecha", kind: "num" },
                     ]}
                  />
               ) : <RecentSales sales={sales ?? []} />}
            </Section>

            <Section
               title="Costos fijos por categoría"
               action={{ to: "/expenses", label: "Ver costos fijos" }}
            >
               {loadingSummary ? <BarsSkeleton /> : <ExpensesByCategory expenses={summary?.expenses} />}
            </Section>
         </div>
      </>
   );
}
