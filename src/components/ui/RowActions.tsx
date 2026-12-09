import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

type Props = {
   label: string;
   onEdit: () => void;
   onDelete?: () => void;
};

/** Botones de editar / eliminar de una fila, con nombre accesible. */
export default function RowActions({ label, onEdit, onDelete }: Props) {
   return (
      <div className="flex items-center justify-end gap-1">
         <button
            type="button"
            className="icon-btn"
            onClick={onEdit}
            aria-label={`Editar ${label}`}
            title="Editar"
         >
            <PencilSquareIcon className="size-5" />
         </button>
         {onDelete && (
            <button
               type="button"
               className="icon-btn icon-btn-danger"
               onClick={onDelete}
               aria-label={`Eliminar ${label}`}
               title="Eliminar"
            >
               <TrashIcon className="size-5" />
            </button>
         )}
      </div>
   );
}
