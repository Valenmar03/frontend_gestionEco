import { useQuery } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import SearchInput from "../ui/SearchInput";
import ModalHeader from "../ui/ModalHeader";
import EmptyRow from "../ui/EmptyRow";
import ModalComponent from "../ModalComponent";
import { getProducts } from "../../api/productAPI";
import ProductCard from "./ProductCard";
import UpdateProductForm from "./UpdateProductForm";
import { Product } from "../../types";
import { TableSkeleton } from "../ui/Skeleton";
import DeleteProductModal from "./DeleteProductModal";

export default function ProductList() {
   const [isOpen, setIsOpen] = useState(false);
   const [productData, setProductData] = useState<Product>();
   const [search, setSearch] = useState("");

   const navigate = useNavigate();
   const location = useLocation();

   const {
      data: products,
      isError,
      isLoading,
   } = useQuery({
      queryKey: ["products"],
      queryFn: getProducts,
   });

   const queryParams = new URLSearchParams(location.search);
   const productId = queryParams.get("productId");
   const confirmDelete = queryParams.get("confirmDelete");

   useEffect(() => {
      if (productId || confirmDelete) {
         setIsOpen(true);
         const id = productId ?? confirmDelete ?? "";
         setProductData(products?.find((p) => p._id === id));
      }
   }, [productId, confirmDelete, products]);

   useEffect(() => {
      if (!isOpen) {
         navigate("", { replace: true });
      }
   }, [isOpen]);

   const filteredProducts = useMemo(
      () =>
         (products ?? []).filter((p) =>
            `${p.type} x ${p.weight}`
               .toLowerCase()
               .includes(search.toLowerCase())
         ),
      [products, search]
   );

   if (isLoading)
      return (
         <TableSkeleton
            label="Cargando productos…"
            summaryWidth="w-80 max-w-full"
            columns={[
               { label: "Producto", kind: "strong", sticky: true },
               { label: "Costo", kind: "num" },
               { label: "Mayorista", kind: "num" },
               { label: "Minorista", kind: "num" },
               { label: "Mercado Libre", kind: "num" },
               { label: "", kind: "actions" },
            ]}
         />
      );
   if (isError)
      return <p className="panel p-6 text-red-600">Error al cargar los productos</p>;

   return (
      <>
         <div className="panel overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-stone-200 p-4 sm:flex-row sm:items-center sm:justify-between">
               <p className="text-sm text-stone-500">
                  Precio de venta por canal y, entre paréntesis, el margen sobre el costo.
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
                        <th className="num">Costo</th>
                        <th className="num">Mayorista</th>
                        <th className="num">Minorista</th>
                        <th className="num">Mercado Libre</th>
                        <th className="text-right">
                           <span className="sr-only">Acciones</span>
                        </th>
                     </tr>
                  </thead>
                  <tbody>
                     {filteredProducts.length ? (
                        filteredProducts.map((product) => (
                           <ProductCard key={product._id} {...product} />
                        ))
                     ) : (
                        <EmptyRow colSpan={6}>
                           No hay productos que coincidan con la búsqueda
                        </EmptyRow>
                     )}
                  </tbody>
               </table>
            </div>
         </div>
         <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
            {productId && productData && (
               <>
                  <ModalHeader
                     title="Editar producto"
                     description="Actualizá el costo o los márgenes por canal."
                     onClose={() => setIsOpen(false)}
                  />
                  <UpdateProductForm product={productData} setIsOpen={setIsOpen} />
               </>
            )}
            {confirmDelete && productData && (
               <DeleteProductModal product={productData} setIsOpen={setIsOpen} />
            )}
         </ModalComponent>
      </>
   );
}
