import { FieldErrors, FieldValues, UseFormRegister } from "react-hook-form";
import { Product } from "../../types";

type MasiveStockFormProps = {
   register: UseFormRegister<FieldValues>;
   data: Product[];
   errors: FieldErrors<FieldValues>;
};
export default function MasiveStockForm({
   register,
   errors,
   data,
}: MasiveStockFormProps) {
   return (
      <>
         {data.map((product) => {
            const inputId = `stock-${product._id}`;
            return (
               <div key={product._id} className="flex flex-col gap-1">
                  <div className="flex items-center gap-3 rounded-lg border border-stone-200 bg-stone-50 py-1.5 pr-1.5 pl-3">
                     <label
                        htmlFor={inputId}
                        className="min-w-0 flex-1 text-[0.95rem] text-stone-800"
                     >
                        {product.type} x {product.weight}{" "}
                        {product.haveWeight ? "kg" : "mL"}
                        <span className="block text-xs text-stone-500 tabular-nums">
                           Stock actual: {product.stock}
                        </span>
                     </label>

                     <input
                        id={inputId}
                        type="number"
                        min={0}
                        defaultValue={0}
                        className={`field w-20 py-1.5 text-right tabular-nums ${
                           errors[product._id] ? "field-error" : ""
                        }`}
                        {...register(product._id, {
                           validate: (value) =>
                              value >= 0 || "El valor debe ser mayor a 0",
                        })}
                     />
                  </div>

                  {errors[product._id] && (
                     <p className="field-error-text">
                        La cantidad no puede ser negativa
                     </p>
                  )}
               </div>
            );
         })}
      </>
   );
}
