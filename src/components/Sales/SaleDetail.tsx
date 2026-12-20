import { useQuery } from "@tanstack/react-query";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getSaleById } from "../../api/SalesAPI";
import { SaleDetailSkeleton } from "../ui/Skeleton";
import { formatCurrency, formatDate, translateType } from "../../helpers";
import { channelBadge } from "./channelBadge";
import { PrinterIcon } from "@heroicons/react/20/solid";
import Invoice from "../Invoice/Invoice";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { TrashIcon } from "@heroicons/react/20/solid";
import { useEffect, useState } from "react";
import ModalComponent from "../ModalComponent";
import DeleteSaleModal from "./DeleteSaleModal";
export default function SaleDetail() {
   const { id } = useParams();
   const navigate = useNavigate();
   const location = useLocation();
   const [isOpen, setIsOpen] = useState(false);

   const {
      data: sale,
      isError,
      isLoading,
   } = useQuery({
      queryKey: ["sale", id],
      queryFn: () => getSaleById(id!),
   });

   const queryParams = new URLSearchParams(location.search);
   const confirmDelete = queryParams.get("confirmDelete");

   useEffect(() => {
      if (!isOpen) {
         navigate("", { replace: true });
      }
   }, [isOpen]);

   if (isLoading) return <SaleDetailSkeleton />;
   if (isError)
      return <p className="panel p-6 text-red-600">Error al cargar la venta</p>;
   if (sale) {
      const discountAmount = sale.subtotal.gross * (sale.discount / 100);
      return (
         <>
            <article className="panel">
               <div className="flex flex-col gap-4 border-b border-stone-200 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                  <div>
                     <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-semibold text-stone-900">
                           Venta #{sale._id.slice(-6).toUpperCase()}
                        </h2>
                        <span className={`badge ring-1 ${channelBadge[sale.type]}`}>
                           {translateType(sale.type)}
                        </span>
                     </div>
                     <p className="mt-1 text-sm text-stone-500 tabular-nums">
                        {formatDate(sale.fecha)}
                     </p>
                  </div>
                  <div className="flex flex-col-reverse gap-2 sm:flex-row">
                     <button
                        type="button"
                        className="btn btn-secondary text-red-700 hover:border-red-300 hover:bg-red-50"
                        onClick={() => {
                           setIsOpen(true);
                           navigate(`${location.pathname}?confirmDelete=${sale._id}`);
                        }}
                     >
                        <TrashIcon className="size-4" />
                        Eliminar
                     </button>
                     <PDFDownloadLink
                        document={<Invoice sale={sale} />}
                        fileName={`Factura_${sale._id}.pdf`}
                        className="btn btn-primary"
                     >
                        {({ loading }) =>
                           loading ? (
                              "Generando PDF…"
                           ) : (
                              <>
                                 <PrinterIcon className="size-4" /> Descargar presupuesto
                              </>
                           )
                        }
                     </PDFDownloadLink>
                  </div>
               </div>

               <div className="grid gap-1 border-b border-stone-200 p-5 sm:p-6">
                  <p className="text-xs font-semibold tracking-wide text-stone-500 uppercase">
                     Cliente
                  </p>
                  <p className="text-xl font-semibold text-stone-900 break-words">
                     {sale.client.name}
                  </p>
                  <p className="text-sm text-stone-500">
                     {[sale.client.address, sale.client.city, sale.client.province]
                        .filter(Boolean)
                        .join(", ")}
                     {sale.client.phoneNumber && ` · ${sale.client.phoneNumber}`}
                  </p>
               </div>

               <div className="overflow-x-auto">
                  <table className="data-table">
                     <thead>
                        <tr>
                           <th>Producto</th>
                           <th className="num">Cantidad</th>
                           <th className="num">Precio unitario</th>
                           <th className="num">Importe</th>
                        </tr>
                     </thead>
                     <tbody>
                        {sale.products.map((prod) => (
                           <tr key={prod.product}>
                              <td className="font-medium text-stone-900">{prod.product}</td>
                              <td className="num">{prod.quantity}</td>
                              <td className="num text-stone-600">
                                 {formatCurrency(prod.unitPrice)}
                              </td>
                              <td className="num font-medium text-stone-900">
                                 {formatCurrency(prod.quantity * prod.unitPrice)}
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>

               <div className="border-t border-stone-200 p-5 sm:p-6">
               <dl className="ml-auto grid max-w-sm grid-cols-[1fr_auto] gap-x-6 gap-y-2 text-[0.95rem] tabular-nums">
                  <dt className="text-stone-500">Subtotal</dt>
                  <dd className="text-right text-stone-900">
                     {formatCurrency(sale.subtotal.gross)}
                  </dd>
                  <dt className="text-stone-500">Descuento ({sale.discount}%)</dt>
                  <dd className="text-right text-stone-900">
                     {sale.discount > 0 ? `− ${formatCurrency(discountAmount)}` : "—"}
                  </dd>
                  <dt className="text-stone-500">IVA</dt>
                  <dd className="text-right text-stone-900">
                     {sale.iva ? "Incluido" : "No incluido"}
                  </dd>
                  <div className="col-span-2 my-1 border-t border-stone-200" aria-hidden="true" />
                  <dt className="self-center font-semibold text-stone-900">Total bruto</dt>
                  <dd className="text-right text-lg font-semibold text-stone-900">
                     {formatCurrency(sale.total.gross)}
                  </dd>
                  <dt className="text-stone-500">Total neto</dt>
                  <dd className="text-right font-medium text-vida-loca-800">
                     {formatCurrency(sale.total.net)}
                  </dd>
               </dl>
               </div>
            </article>

            <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
               {confirmDelete && (
                  <DeleteSaleModal sale={sale} setIsOpen={setIsOpen} />
               )}
            </ModalComponent>
         </>
      );
   }
}
