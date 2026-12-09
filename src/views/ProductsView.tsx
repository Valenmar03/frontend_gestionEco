import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { PlusIcon } from "@heroicons/react/20/solid";
import PageHeader from "../components/ui/PageHeader";
import ModalHeader from "../components/ui/ModalHeader";
import { createProduct } from "../api/productAPI";
import ModalComponent from "../components/ModalComponent";
import ProductForm from "../components/Products/ProductForm";
import { CreateProductForm } from "../types";
import ProductList from "../components/Products/ProductList";
import { pages } from "../data";

export default function ProductsView() {
   const page = pages.find((p) => p.title === "Productos");
   const [isOpen, setIsOpen] = useState(false);

   const initialValues: CreateProductForm = {
      type: "",
      haveWeight: true,
      weight: 0,
      cost: 0,
      revenuePercentage: {
         wholesale: 0,
         retail: 0,
         mercadoLibre: 0,
      },
   };

   const {
      register,
      handleSubmit,
      formState: { errors },
      reset,
   } = useForm({ defaultValues: initialValues });

   const queryClient = useQueryClient();

   const { mutate } = useMutation({
      mutationFn: createProduct,
      onSuccess: (data) => {
         toast.success(data);
         setIsOpen(false);
         queryClient.invalidateQueries({ queryKey: ["products"] });
         reset();
      },
      onError: (error: any) => {
         toast.error(error.message);
      },
   });

   const handleForm = (formData: CreateProductForm) => {
      formData.revenuePercentage.mercadoLibre /= 100;
      formData.revenuePercentage.retail /= 100;
      formData.revenuePercentage.wholesale /= 100;
      
      mutate(formData)
   };

   return (
      <>
         <PageHeader
            title={page?.title ?? "Productos"}
            description="Costos y precios de venta por canal"
            actions={
               <button
                  onClick={() => setIsOpen(true)}
                  className="btn btn-primary w-full sm:w-auto"
               >
                  <PlusIcon className="size-5" />
                  Agregar producto
               </button>
            }
         />

         <ProductList />

         <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
            <div>
               <ModalHeader
                  title="Agregar producto"
                  description="Completá los datos para agregar el producto."
                  onClose={() => setIsOpen(false)}
               />

               <form
                  className="space-y-5 mt-5"
                  onSubmit={handleSubmit(handleForm)}
                  noValidate
               >
                  <ProductForm register={register} errors={errors} />
               </form>
            </div>
         </ModalComponent>
      </>
   );
}
