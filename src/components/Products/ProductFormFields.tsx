import { FieldErrors, UseFormRegister } from "react-hook-form";
import { CreateProductForm } from "../../types";
import { parseDecimal } from "../../helpers";

type ProductFormProps = {
   errors: FieldErrors<CreateProductForm>;
   register: UseFormRegister<CreateProductForm>;
};

export default function ProductFormFields({
   errors,
   register,
}: ProductFormProps) {
   const priceFields = [
      { key: "wholesale", label: "Porcentaje Ganancia Mayorista" },
      { key: "retail", label: "Porcentaje Ganancia Minorista" },
      { key: "mercadoLibre", label: "Porcentaje Ganancia MercadoLibre" },
   ] as const;

   return (
      <div className="space-y-5">
         <div className="flex flex-col gap-1.5">
            <label htmlFor="type" className="field-label">
               Tipo de Producto
            </label>
            <input
               id="type"
               type="text"
               placeholder="Ej: Insecticida"
               className={`field ${
                  errors.type ? "field-error" : ""
               }`}
               {...register("type", { required: "Este campo es obligatorio" })}
            />
            {errors.type && (
               <p className="field-error-text">{errors.type.message}</p>
            )}
         </div>

         <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-col gap-1.5 w-full sm:w-1/2">
               <label htmlFor="weight" className="field-label">
                  Peso / Volumen
               </label>
               <div className="flex">
                  <input
                     type="number"
                     id="weight"
                     placeholder="Cantidad"
                     className={`field rounded-r-none ${
                        errors.weight ? "field-error" : ""
                     }`}
                     {...register("weight", {
                        validate: (value) =>
                           value > 0 || "El valor debe ser mayor a 0",
                     })}
                  />
                  <select
                     className="field w-auto rounded-l-none border-l-0 bg-stone-50"
                     {...register("haveWeight")}
                  >
                     <option value="true">Kg.</option>
                     <option value="false">mL.</option>
                  </select>
               </div>
               {errors.weight && (
                  <p className="field-error-text">
                     {errors.weight.message}
                  </p>
               )}
            </div>

            <div className="flex flex-col gap-1.5 w-full sm:w-1/2">
               <label htmlFor="cost" className="field-label">
                  Costo
               </label>
               <input
                  type="number"
                  id="cost"
                  placeholder="Costo del producto"
                  className={`field ${
                     errors.cost ? "field-error" : ""
                  }`}
                  {...register("cost", {
                     validate: (value) =>
                        value > 0 || "El valor debe ser mayor a 0",
                  })}
               />
               {errors.cost && (
                  <p className="field-error-text">{errors.cost.message}</p>
               )}
            </div>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {priceFields.map(({ key, label }) => (
               <div key={key} className="flex flex-col gap-1.5">
                  <label htmlFor={key} className="field-label">
                     {label}
                  </label>
                  <input
                     type="text"
                     inputMode="decimal"
                     id={key}
                     placeholder={`Ej.: 100`}
                     className={`field ${
                        errors.revenuePercentage?.[key]?.message
                           ? "field-error"
                           : ""
                     }`}
                     {...register(
                        `revenuePercentage.${key}` as `revenuePercentage.${typeof key}`,
                        {
                           setValueAs: (v: string | number) => parseDecimal(v),
                           validate: (value: number) =>
                              (Number.isFinite(value) && value > 0) || "Ingresá un número mayor a 0 (podés usar coma)",
                        }
                     )}
                  />
                  {errors.revenuePercentage?.[key] &&
                     typeof errors.revenuePercentage[key] !== "string" && (
                        <p className="field-error-text">
                           {(errors.revenuePercentage[key] as any).message}
                        </p>
                     )}
               </div>
            ))}
         </div>
      </div>
   );
}
