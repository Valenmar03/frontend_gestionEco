import { useState } from "react";
import { pages } from "../data";
import { Outlet, Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeftIcon, PlusIcon } from "@heroicons/react/20/solid";
import PageHeader from "../components/ui/PageHeader";
import MonthYearPicker from "../components/MonthYearPicker";

export default function SalesView() {
   const page = pages.find((page) => page.title === "Ventas");
   const { pathname } = useLocation();
   const { id } = useParams();

   const now = new Date();
   const [dateKey, setDateKey] = useState(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
   );

   const isAddSale = pathname === "/sales/add-sale";
   const isDetail = Boolean(id);

   return (
      <>
         <PageHeader
            title={isAddSale ? "Nueva venta" : isDetail ? "Detalle de venta" : page?.title ?? "Ventas"}
            description={
               isAddSale
                  ? "Elegí el cliente, el canal y los productos."
                  : isDetail
                  ? undefined
                  : "Ventas del mes, por cliente y canal"
            }
            actions={
               isAddSale || isDetail ? (
                  <Link to="/sales" className="btn btn-secondary w-full sm:w-auto">
                     <ArrowLeftIcon className="size-4" />
                     Volver a ventas
                  </Link>
               ) : (
                  <>
                     <MonthYearPicker value={dateKey} onChange={setDateKey} />
                     <Link to="/sales/add-sale" className="btn btn-primary w-full sm:w-auto">
                        <PlusIcon className="size-5" />
                        Nueva venta
                     </Link>
                  </>
               )
            }
         />

         <Outlet context={dateKey} />
      </>
   );
}
