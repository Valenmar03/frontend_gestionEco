import { XMarkIcon } from "@heroicons/react/20/solid";
import { Product } from "../../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../../api/productAPI";
import { toast } from "react-toastify";

type DeleteProductModalProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
    product: Product
}

export default function DeleteProductModal({product, setIsOpen} : DeleteProductModalProps) {

    const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: deleteProduct,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
            setIsOpen(false);
            toast.success(data.message)
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })

    const handleDelete = () => {
        mutate({id: product._id})
    }

   return (
      <>
         <h2 className="text-xl font-semibold text-stone-900">Eliminar producto</h2>
         <p className="mt-1 text-[0.95rem] text-stone-500">
            ¿Está seguro que desea eliminar{" "}
            <span className="font-semibold">
               {`${product?.type} x ${product?.weight}${
                  product?.haveWeight ? "Kg." : "mL."
               }`}
            </span>
            ?
         </p>
         <button
            onClick={() => setIsOpen(false)}
            className="icon-btn absolute top-4 right-4" aria-label="Cerrar"
         >
            <XMarkIcon className="size-5" />
         </button>
         <div className="mt-6 flex flex-row-reverse justify-start gap-3">
            <button
               className="btn btn-danger"
               onClick={() => {
                  setIsOpen(false);
                  handleDelete()
               }}
            >
               Eliminar
            </button>
            <button
               className="btn btn-secondary"
               onClick={() => setIsOpen(false)}
            >
               Cancelar
            </button>
         </div>
      </>
   );
}
