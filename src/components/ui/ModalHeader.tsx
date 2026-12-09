import { XMarkIcon } from "@heroicons/react/20/solid";
import type { ReactNode } from "react";

type Props = {
   title: string;
   description?: ReactNode;
   onClose: () => void;
};

export default function ModalHeader({ title, description, onClose }: Props) {
   return (
      <div className="mb-6 flex items-start justify-between gap-4">
         <div>
            <h2 className="text-xl font-semibold text-stone-900">{title}</h2>
            {description && (
               <p className="mt-1 text-[0.95rem] text-stone-500">{description}</p>
            )}
         </div>
         <button
            type="button"
            onClick={onClose}
            className="icon-btn -mt-1 -mr-2 shrink-0"
            aria-label="Cerrar"
         >
            <XMarkIcon className="size-5" />
         </button>
      </div>
   );
}
