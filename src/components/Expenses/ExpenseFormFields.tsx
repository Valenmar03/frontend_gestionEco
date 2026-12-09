import { FieldErrors, UseFormRegister } from "react-hook-form";
import { CreateExpenseForm } from "../../types";
import { EXPENSE_CATEGORIES } from "../../data/expenseCategories";

type ExpenseFormProps = {
   errors: FieldErrors<CreateExpenseForm>;
   register: UseFormRegister<CreateExpenseForm>;
};

export default function ExpenseFormFields({
   errors,
   register,
}: ExpenseFormProps) {
   return (
      <div className="space-y-5">
         {/* Descripción */}
         <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className="field-label">
               Concepto
            </label>
            <input
               id="description"
               type="text"
               placeholder="Ej: Alquiler del depósito, sueldo de diciembre…"
               className={`field ${
                  errors.description ? "field-error" : ""
               }`}
               {...register("description", {
                  required: "Este campo es obligatorio",
                  minLength: {
                     value: 3,
                     message: "Debe tener al menos 3 caracteres",
                  },
               })}
            />
            {errors.description && (
               <p className="field-error-text">
                  {errors.description.message}
               </p>
            )}
         </div>

         {/* Proveedor / beneficiario */}
         <div className="flex flex-col gap-1.5">
            <label htmlFor="beneficiario" className="field-label">
               Proveedor / beneficiario
            </label>
            <input
               id="beneficiario"
               type="text"
               placeholder="A quién se le paga (opcional)"
               className="field"
               {...register("beneficiario")}
            />
         </div>

         {/* Monto y Fecha */}
         <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-col gap-1.5 w-full sm:w-1/2">
               <label htmlFor="amount" className="field-label">
                  Monto
               </label>
               <input
                  id="amount"
                  type="number"
                  placeholder="Ej: 12500"
                  className={`field ${
                     errors.amount ? "field-error" : ""
                  }`}
                  {...register("amount", {
                     valueAsNumber: true,
                     validate: (v) =>
                        v > 0 ? true : "El monto debe ser mayor a 0",
                  })}
               />
               {errors.amount && (
                  <p className="field-error-text">
                     {errors.amount.message as string}
                  </p>
               )}
            </div>

            <div className="flex flex-col gap-1.5 w-full sm:w-1/2">
               <label htmlFor="date" className="field-label">
                  Fecha
               </label>
               <input
                  id="date"
                  type="date"
                  className={`field ${
                     errors.date ? "field-error" : ""
                  }`}
                  {...register("date", {
                     required: "La fecha es obligatoria",
                  })}
               />
               {errors.date && (
                  <p className="field-error-text">{errors.date.message}</p>
               )}
            </div>
         </div>

         {/* Categoría y Notas */}
         <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-col gap-1.5 w-full sm:w-1/2">
               <label htmlFor="category" className="field-label">
                  Categoría
               </label>
               <select
                  id="category"
                  className={`field ${errors.category ? "field-error" : ""}`}
                  defaultValue=""
                  {...register("category", {
                     required: "Elegí una categoría",
                  })}
               >
                  <option value="" disabled>
                     Elegí una categoría
                  </option>
                  {EXPENSE_CATEGORIES.map((c) => (
                     <option key={c} value={c}>
                        {c}
                     </option>
                  ))}
               </select>
               {errors.category && (
                  <p className="field-error-text">
                     {errors.category.message}
                  </p>
               )}
            </div>

            <div className="flex flex-col gap-1.5 w-full sm:w-1/2">
               <label htmlFor="notes" className="field-label">
                  Notas
               </label>
               <textarea
                  id="notes"
                  rows={3}
                  placeholder="Detalles adicionales (opcional)"
                  className={`field ${
                     errors.notes ? "field-error" : ""
                  }`}
                  {...register("notes")}
               />
               {errors.notes && (
                  <p className="field-error-text">{errors.notes.message}</p>
               )}
            </div>
         </div>
      </div>
   );
}
