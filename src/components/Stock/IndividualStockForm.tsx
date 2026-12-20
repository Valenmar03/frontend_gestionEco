import { useForm } from "react-hook-form";
import { Product } from "../../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addStock } from "../../api/productAPI";
import { toast } from "react-toastify";

type IndividualStockFormProps = {
   product: Product;
   setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};
export default function IndividualStockForm({
   product,
   setIsOpen,
}: IndividualStockFormProps) {
   const initalValues = {
      remainingStock: product.stock,
      motivo: "",
   };

   const {
      register,
      handleSubmit,
      formState: { errors },
      reset,
   } = useForm({
      defaultValues: initalValues,
   });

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

   const handleForm = (formData: { remainingStock: number; motivo: string }) => {
      const { remainingStock, motivo } = formData;
      const diff = Number(remainingStock) - product.stock;
      if (diff === 0) {
         toast.info("El stock ya es ese valor");
         return;
      }
      mutate({
         tipo: "correccion",
         motivo: motivo.trim(),
         items: [{ id: product._id, stock: diff }],
      });
   };

   return (
      <form noValidate onSubmit={handleSubmit(handleForm)} className="space-y-4">
         <div className="flex flex-col gap-1.5">
            <label htmlFor="stock" className="field-label">
               Stock actual de {product.type} x {product.weight}{" "}
               {product.haveWeight ? "kg" : "mL"}
            </label>
            <input
               id="stock"
               type="number"
               min={0}
               className={`field tabular-nums ${errors.remainingStock ? "field-error" : ""}`}
               {...register("remainingStock", {
                  validate: (v) => v >= 0 || "El stock no puede ser negativo",
               })}
            />
            {errors.remainingStock && (
               <p className="field-error-text">El stock no puede ser negativo</p>
            )}
         </div>
         <div className="flex flex-col gap-1.5">
            <label htmlFor="motivo" className="field-label">
               Motivo de la corrección
            </label>
            <input
               id="motivo"
               type="text"
               placeholder="Ej.: conteo físico, mercadería dañada…"
               className={`field ${errors.motivo ? "field-error" : ""}`}
               {...register("motivo", {
                  validate: (v) => v.trim().length > 0 || "Indicá el motivo",
               })}
            />
            {errors.motivo && <p className="field-error-text">{errors.motivo.message}</p>}
         </div>
         <button type="submit" className="btn btn-primary w-full">
            Guardar stock
         </button>
      </form>
   );
}
