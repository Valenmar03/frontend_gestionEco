import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/20/solid";

type Props = {
   value: string;
   onChange: (value: string) => void;
   placeholder: string;
   className?: string;
};

export default function SearchInput({ value, onChange, placeholder, className = "" }: Props) {
   return (
      <div className={`relative w-full sm:w-80 ${className}`}>
         <MagnifyingGlassIcon
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
         />
         <input
            type="search"
            className="field pr-9 pl-10 [&::-webkit-search-cancel-button]:hidden"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
         />
         {value && (
            <button
               type="button"
               onClick={() => onChange("")}
               className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700"
               aria-label="Limpiar búsqueda"
            >
               <XMarkIcon className="size-4" />
            </button>
         )}
      </div>
   );
}
