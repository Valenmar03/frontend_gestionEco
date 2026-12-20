import { useQuery } from "@tanstack/react-query";
import { getSalesByMonth } from "../../api/SalesAPI";
import { TableSkeleton } from "../ui/Skeleton";
import SalesCard from "./SalesCard";
import SearchInput from "../ui/SearchInput";
import EmptyRow from "../ui/EmptyRow";
import { formatCurrency } from "../../helpers";
import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";

export default function SalesList() {
   const [search, setSearch] = useState("");
   const date = useOutletContext<String>();
   const [year, month] = date.split("-");

   const { data, isError, isLoading } = useQuery({
      queryKey: ["sales", month],
      queryFn: () => getSalesByMonth(+month, +year),
   });

   const filteredSales = useMemo(
      () =>
         (data ?? []).filter((sale) =>
            `${sale.client.name}`.toLowerCase().includes(search.toLowerCase())
         ),
      [data, search]
   );

   if (isLoading)
      return (
         <TableSkeleton
            label="Cargando ventas…"
            columns={[
               { label: "Cliente", kind: "strong", sticky: true },
               { label: "Fecha", responsive: "hidden sm:table-cell" },
               { label: "Canal", kind: "badge", responsive: "hidden sm:table-cell" },
               { label: "Productos", responsive: "hidden md:table-cell" },
               { label: "Total neto", kind: "num", responsive: "hidden md:table-cell" },
               { label: "Total bruto", kind: "num" },
            ]}
         />
      );
   if (isError)
      return <p className="panel p-6 text-red-600">Error al cargar las ventas</p>;
   if (data) {
      const totalGross = filteredSales.reduce((acc, s) => acc + s.total.gross, 0);
      return (
         <div className="panel overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-stone-200 p-4 sm:flex-row sm:items-center sm:justify-between">
               <p className="text-sm text-stone-500">
                  {filteredSales.length} ventas ·{" "}
                  <span className="font-semibold text-stone-900 tabular-nums">
                     {formatCurrency(totalGross)}
                  </span>{" "}
                  facturado
               </p>
               <SearchInput
                  value={search}
                  onChange={setSearch}
                  placeholder="Buscar por cliente"
               />
            </div>
            <div className="w-full overflow-x-auto">
               <table className="data-table">
                  <thead>
                     <tr>
                        <th className="sticky-col">Cliente</th>
                        <th className="hidden sm:table-cell">Fecha</th>
                        <th className="hidden sm:table-cell">Canal</th>
                        <th className="hidden md:table-cell">Productos</th>
                        <th className="num hidden md:table-cell">Total neto</th>
                        <th className="num">Total bruto</th>
                     </tr>
                  </thead>
                  <tbody>
                     {filteredSales.length ? (
                        filteredSales.map((sale) => (
                           <SalesCard sale={sale} key={sale._id} />
                        ))
                     ) : (
                        <EmptyRow colSpan={6}>
                           {search
                              ? "No hay ventas que coincidan con la búsqueda"
                              : "No hay ventas cargadas en este mes"}
                        </EmptyRow>
                     )}
                  </tbody>
               </table>
            </div>
         </div>
      );
   }
}
