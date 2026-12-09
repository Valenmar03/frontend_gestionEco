import { XMarkIcon } from "@heroicons/react/24/solid";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { Sale } from "../../types";
import { deleteSale } from "../../api/SalesAPI";
import { useNavigate } from "react-router-dom";

type DeleteSaleModalProps = {
   sale: Sale;
   setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeleteSaleModal({
   sale,
   setIsOpen,
}: DeleteSaleModalProps) {
   const queryClient = useQueryClient();
   const navigate = useNavigate();

   const { mutate } = useMutation({
      mutationFn: deleteSale,
      onSuccess: (data) => {
         queryClient.invalidateQueries({ queryKey: ["sales"] });
         setIsOpen(false);
         toast.success(data.message);
         navigate("/sales")
      },
      onError: (error) => {
         toast.error(error.message);
      },
   });

   const handleDelete = () => {
      mutate({ id: sale._id });
   };

   return (
      <>
         <h2 className="text-xl font-semibold text-stone-900">Eliminar venta</h2>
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
                  handleDelete();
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
