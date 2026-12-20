import { useQuery } from "@tanstack/react-query";
import { getStockMovements } from "../../api/productAPI";
import { InlineTableSkeleton } from "../ui/Skeleton";
import EmptyRow from "../ui/EmptyRow";
import type { StockMovement } from "../../types";

const TIPOS: Record<StockMovement["tipo"], string> = {
   venta: "Venta",
   anulacion_venta: "Venta anulada",
   edicion_venta: "Venta editada",
   recepcion: "Pedido recibido",
   correccion: "Corrección",
};

const formatDateTime = (d: string) =>
   new Date(d).toLocaleString("es-AR", {
      timeZone: "America/Argentina/Buenos_Aires",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
   });

export default function StockHistory() {
   const { data, isLoading, isError } = useQuery({
      queryKey: ["stock-movements"],
      queryFn: () => getStockMovements(),
   });

   if (isLoading)
      return (
         <InlineTableSkeleton
            label="Cargando historial…"
            className="mt-4"
            columns={[
               { label: "Fecha" },
               { label: "Producto", kind: "strong" },
               { label: "Tipo" },
               { label: "Cantidad", kind: "num" },
               { label: "Stock", kind: "num" },
               { label: "Motivo" },
               { label: "Usuario" },
            ]}
         />
      );
   if (isError) return <p className="text-red-600">Error al cargar el historial</p>;

   return (
      <div className="mt-4 max-h-[60vh] overflow-auto">
         <table className="data-table">
            <thead>
               <tr>
                  <th>Fecha</th>
                  <th>Producto</th>
                  <th>Tipo</th>
                  <th className="num">Cantidad</th>
                  <th className="num">Stock</th>
                  <th>Motivo</th>
                  <th>Usuario</th>
               </tr>
            </thead>
            <tbody>
               {data?.length ? (
                  data.map((m) => (
                     <tr key={m._id}>
                        <td className="tabular-nums">{formatDateTime(m.createdAt)}</td>
                        <td>{m.productLabel}</td>
                        <td>{TIPOS[m.tipo]}</td>
                        <td className={`num ${m.cantidad < 0 ? "text-red-700" : "text-vida-loca-800"}`}>
                           {m.cantidad > 0 ? `+${m.cantidad}` : m.cantidad}
                        </td>
                        <td className="num">{m.stockResultante}</td>
                        <td className="!whitespace-normal">{m.motivo ?? "—"}</td>
                        <td>{m.usuario?.userName ?? "—"}</td>
                     </tr>
                  ))
               ) : (
                  <EmptyRow colSpan={7}>Todavía no hay movimientos registrados.</EmptyRow>
               )}
            </tbody>
         </table>
      </div>
   );
}
