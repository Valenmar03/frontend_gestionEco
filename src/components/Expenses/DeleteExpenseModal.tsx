import { XMarkIcon } from "@heroicons/react/24/solid"
import { Expense } from "../../types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { deleteExpense } from "../../api/expensesAPI"


type DeleteExpenseModalProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
    expense: Expense
}

export default function DeleteExpenseModal({expense, setIsOpen} :DeleteExpenseModalProps) {
  const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: deleteExpense,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["expenses"] });
            setIsOpen(false);
            toast.success(data.message)
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })

    const handleDelete = () => {
        mutate({id: expense._id})
    }

   return (
      <>
         <h2 className="text-xl font-semibold text-stone-900">Eliminar costo fijo</h2>
         <p className="mt-1 text-[0.95rem] text-stone-500">
            ¿Está seguro que desea eliminar{" "}
            <span className="font-semibold">
               {`${expense.description}`}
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
