import { CreateClientForm } from "../../types";
import { FieldErrors, UseFormRegister } from "react-hook-form";

type ClientFormsFieldsProps = {
   register: UseFormRegister<CreateClientForm>;
   errors: FieldErrors<CreateClientForm>;
};

export default function ClientFormsFields({
   register,
   errors,
}: ClientFormsFieldsProps) {
   return (
      <>
         <div className="flex flex-col gap-1.5">
            {errors.name && <p className="text-red-600">{errors.name.message}</p>}
            <label htmlFor="name" className="field-label">Nombre</label>
            <input
               type="text"
               id="name"
               className={`field ${
                  errors.name ? "field-error" : ""
               }`}
               placeholder="Nombre del Cliente"
               {...register("name", {
                  required: "Este campo es obligatorio",
                  minLength: {
                     value: 4,
                     message: "El nombre debe tener al menos 4 caracteres",
                  },
               })}
            />
         </div>

         <div className="flex flex-col gap-1.5">
            {errors.cuil && <p className="text-red-600">{errors.cuil.message}</p>}
            <label htmlFor="cuil" className="field-label">CUIL / CUIT</label>
            <input
               type="text"
               id="cuil"
               className={`field ${
                  errors.cuil ? "field-error" : ""
               }`}
               placeholder="Número de CUIL / CUIT del Cliente"
               {...register("cuil", {
                  required: "Este campo es obligatorio",
                  minLength: {
                     value: 10,
                     message: "El CUIL/CUIT debe tener al menos 10 caracteres",
                  },
               })}
            />
         </div>

         <div className="flex flex-col gap-1.5">
            {errors.phoneNumber && (
               <p className="text-red-600">{errors.phoneNumber.message}</p>
            )}
            <label htmlFor="phoneNumber" className="field-label">Teléfono</label>
            <input
               type="text"
               id="phoneNumber"
               className={`field ${
                  errors.phoneNumber ? "field-error" : ""
               }`}
               placeholder="Número de Teléfono del Cliente"
               {...register("phoneNumber", {
                  required: "Este campo es obligatorio",
               })}
            />
         </div>

         <div className="flex flex-wrap gap-3 w-full mt-4">
            <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
               <label htmlFor="address" className="field-label">Dirección</label>
               <input
                  type="text"
                  id="address"
                  className={`field ${
                     errors.address ? "field-error" : ""
                  }`}
                  placeholder="Dirección del Cliente"
                  {...register("address", {
                     required: "Este campo es obligatorio",
                  })}
                  />
                  {errors.address && <p className="text-red-600">{errors.address.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5 flex-1 min-w-[150px]">
               <label htmlFor="cp" className="field-label">CP</label>
               <input
                  type="number"
                  id="cp"
                  className="field"
                  placeholder="Código Postal"
                  {...register("cp")}
               />
            </div>

            <div className="flex flex-col gap-1.5 flex-1 min-w-[150px]">
               <label htmlFor="province" className="field-label">Provincia</label>
               <input
                  type="text"
                  id="province"
                  className="field"
                  placeholder="Provincia"
                  {...register("province")}
               />
            </div>

            <div className="flex flex-col gap-1.5 flex-1 min-w-[150px]">
               <label htmlFor="location" className="field-label">Localidad</label>
               <input
                  type="text"
                  id="location"
                  className="field"
                  placeholder="Localidad"
                  {...register("city")}
               />
            </div>
         </div>
      </>
   );
}
