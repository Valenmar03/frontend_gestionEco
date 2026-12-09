import type { ReactNode } from "react";

type Props = {
   title: string;
   description?: string;
   /** Acciones a la derecha: botón principal, selector de mes, etc. */
   actions?: ReactNode;
};

export default function PageHeader({ title, description, actions }: Props) {
   return (
      <header className="mb-6 flex flex-col gap-4 sm:mb-8 md:flex-row md:items-end md:justify-between">
         <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-balance text-stone-900 sm:text-3xl">
               {title}
            </h1>
            {description && (
               <p className="mt-1 text-[0.95rem] text-stone-500">{description}</p>
            )}
         </div>
         {actions && (
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
               {actions}
            </div>
         )}
      </header>
   );
}
