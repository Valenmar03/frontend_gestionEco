import { useMemo, useState } from "react";
import ModalComponent from "../components/ModalComponent";
import StockList from "../components/Stock/StockList";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addStock, getProducts } from "../api/productAPI";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { AddStockForm } from "../types";
import MasiveStockForm from "../components/Stock/MasiveStockForm";
import { TableSkeleton } from "../components/ui/Skeleton";
import { pages } from "../data";
import { TruckIcon, ClockIcon } from "@heroicons/react/20/solid";
import StockHistory from "../components/Stock/StockHistory";
import PageHeader from "../components/ui/PageHeader";
import ModalHeader from "../components/ui/ModalHeader";
import SearchInput from "../components/ui/SearchInput";

export default function StockManagmentView() {
   const page = pages.filter((page) => page.title === "Control de stock")[0];
   const [isOpen, setIsOpen] = useState(false);
   const [historyOpen, setHistoryOpen] = useState(false);
   const [search, setSearch] = useState("");

   const { data, isError, isLoading } = useQuery({
      queryKey: ["products"],
      queryFn: getProducts,
   });

   const {
      register,
      handleSubmit,
      formState: { errors },
      reset,
   } = useForm();

   const queryClient = useQueryClient();

   const { mutate } = useMutation({
      mutationFn: addStock,
      onSuccess: ({ message }) => {
         toast.success(message);
         setIsOpen(false);
         queryClient.invalidateQueries({ queryKey: ["products"] });
         queryClient.invalidateQueries({ queryKey: ["stock-movements"] });
         reset();
      },
      onError: (error) => {
         toast.error(error.message);
      },
   });

   const handleForm = (formData: AddStockForm) => {
      const items = Object.keys(formData)
         .map((key) => ({ id: key, stock: Number(formData[key]) }))
         .filter((i) => i.stock > 0);
      if (items.length === 0) {
         toast.info("Ingresá al menos una cantidad");
         return;
      }
      mutate({ tipo: "recepcion", items });
   };

   const filteredProducts = useMemo(
      () =>
         (data ?? []).filter((p) =>
            `${p.type} x ${p.weight}`
               .toLowerCase()
               .includes(search.toLowerCase())
         ),
      [data, search]
   );

   return (
      <>
         <PageHeader
            title={page.title}
            description="Unidades disponibles de cada presentación"
            actions={
               <>
               <button
                  onClick={() => setHistoryOpen(true)}
                  className="btn btn-secondary w-full sm:w-auto"
               >
                  <ClockIcon className="size-5 text-stone-500" />
                  Historial
               </button>
               <button
                  onClick={() => setIsOpen(true)}
                  disabled={isLoading || isError}
                  className="btn btn-primary w-full sm:w-auto"
               >
                  <TruckIcon className="size-5" />
                  Cargar pedido recibido
               </button>
               </>
            }
         />
         <div>
            {isLoading ? (
               <TableSkeleton
                  label="Cargando stock…"
                  summaryWidth="w-64 max-w-full"
                  columns={[
                     { label: "Producto", kind: "strong", sticky: true },
                     { label: "Stock", kind: "num" },
                     { label: "Estado", kind: "badge" },
                     { label: "", kind: "button" },
                  ]}
               />
            ) : isError ? (
               <p className="panel p-6 text-red-600">Error al cargar los productos</p>
            ) : (
               data && <StockList data={data} />
            )}
         </div>
         <ModalComponent isOpen={historyOpen} setIsOpen={setHistoryOpen}>
            <ModalHeader
               title="Historial de movimientos"
               description="Últimos cambios de stock: ventas, pedidos recibidos y correcciones."
               onClose={() => setHistoryOpen(false)}
            />
            <StockHistory />
         </ModalComponent>
         <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
            <ModalHeader
               title="Cargar pedido recibido"
               description="Ingresá cuántas unidades llegaron de cada producto. Se suman al stock actual."
               onClose={() => setIsOpen(false)}
            />
            <SearchInput
               value={search}
               onChange={setSearch}
               placeholder="Buscar producto"
               className="sm:w-full"
            />
            <form
               className="mt-4 flex flex-col gap-3 sm:grid sm:grid-cols-2"
               onSubmit={handleSubmit(handleForm)}
               noValidate
            >
               {data && (
                  <MasiveStockForm
                     register={register}
                     data={filteredProducts!}
                     errors={errors}
                  />
               )}
               <button type="submit" className="btn btn-primary col-span-2 mt-3 w-full">
                  Sumar al stock
               </button>
            </form>
         </ModalComponent>
      </>
   );
}
