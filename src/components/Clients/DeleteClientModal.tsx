import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteClient } from "../../api/clientAPI"
import { Client } from "../../types"
import { toast } from "react-toastify"
import { XMarkIcon } from "@heroicons/react/20/solid"

type DeleteClientModalProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
    client: Client
}

export default function DeleteClientModal({client, setIsOpen} : DeleteClientModalProps) {

    const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: deleteClient,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["clients"] });
            setIsOpen(false);
            toast.success(data.message)
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })

    const handleDelete = () => {
        mutate({id: client._id})
    }
  return (
    <>
      <h2 className="text-xl font-semibold text-stone-900">Eliminar cliente</h2>
         <p className="mt-1 text-[0.95rem] text-stone-500">
            ¿Está seguro que desea eliminar{" "}
            <span className="font-semibold">
               {`${client?.name}`}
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
  )
}
