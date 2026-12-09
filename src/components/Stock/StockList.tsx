import { isLowStock } from "../../helpers";
import { useLocation, useNavigate } from "react-router-dom";
import { Product } from "../../types";
import ModalComponent from "../ModalComponent";
import StockCard from "./StockCard";
import { useEffect, useMemo, useState } from "react";
import SearchInput from "../ui/SearchInput";
import ModalHeader from "../ui/ModalHeader";
import EmptyRow from "../ui/EmptyRow";
import IndividualStockForm from "./IndividualStockForm";

export default function StockList({ data }: { data: Product[] }) {
   const [isOpen, setIsOpen] = useState(false);
   const [productData, setProductData] = useState<Product>();
   const [search, setSearch] = useState("");

   const navigate = useNavigate();
   const location = useLocation();
   const queryParams = new URLSearchParams(location.search);
   const taskId = queryParams.get("productId");

   useEffect(() => {
      if (taskId) {
         setIsOpen(true);
         setProductData(data?.find((product) => product._id === taskId));
      }
   }, [taskId]);
   useEffect(() => {
      if (!isOpen) {
         navigate("", { replace: true });
      }
   }, [isOpen]);

   const filteredProducts = useMemo(
      () =>
         (data ?? []).filter((p) =>
            `${p.type} x ${p.weight}`
               .toLowerCase()
               .includes(search.toLowerCase())
         ),
      [data, search]
   );

   const lowCount = (data ?? []).filter((p) => isLowStock(p.stock)).length;

   return (
      <>
         <div className="panel overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-stone-200 p-4 sm:flex-row sm:items-center sm:justify-between">
               <p className="text-sm text-stone-500">
                  {filteredProducts.length} productos
                  {lowCount > 0 && (
                     <>
                        {" · "}
                        <span className="font-medium text-amber-700">
                           {lowCount} con poco stock o agotados
                        </span>
                     </>
                  )}
               </p>
               <SearchInput
                  value={search}
                  onChange={setSearch}
                  placeholder="Buscar producto"
               />
            </div>
            <div className="w-full overflow-x-auto">
               <table className="data-table">
                  <thead>
                     <tr>
                        <th className="sticky-col">Producto</th>
                        <th className="num">Stock</th>
                        <th>Estado</th>
                        <th className="text-right">
                           <span className="sr-only">Acciones</span>
                        </th>
                     </tr>
                  </thead>
                  <tbody>
                     {filteredProducts.length ? (
                        filteredProducts.map((product) => (
                           <StockCard key={product._id} {...product} />
                        ))
                     ) : (
                        <EmptyRow colSpan={4}>
                           No hay productos que coincidan con la búsqueda
                        </EmptyRow>
                     )}
                  </tbody>
               </table>
            </div>
         </div>
         <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
            <ModalHeader
               title="Corregir stock"
               description="Ingresá cuántas unidades quedan realmente de este producto."
               onClose={() => setIsOpen(false)}
            />
            {productData && (
               <IndividualStockForm setIsOpen={setIsOpen} product={productData} />
            )}
         </ModalComponent>
      </>
   );
}
