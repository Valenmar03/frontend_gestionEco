import { parseDecimal } from "../../helpers";
import { PlusIcon } from "@heroicons/react/20/solid";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getClients } from "../../api/clientAPI";
import { Client, SaleType } from "../../types";

type SalesFormFieldsProps = {
   setClient: React.Dispatch<React.SetStateAction<Client>>;
   setIva: React.Dispatch<React.SetStateAction<boolean>>;
   setDto: React.Dispatch<React.SetStateAction<number>>;
   setType: React.Dispatch<React.SetStateAction<SaleType>>;
   fecha: string;
   maxFecha: string;
   setFecha: React.Dispatch<React.SetStateAction<string>>;
   errors: { client: string; dto: string; type: string; fecha: string };
};

export default function SalesFormFields({
   setClient,
   setIva,
   setDto,
   setType,
   fecha,
   maxFecha,
   setFecha,
   errors,
}: SalesFormFieldsProps) {
   const { data: clients } = useQuery({
      queryKey: ["clients"],
      queryFn: getClients,
   });

   const handleChangeClient = (id: string) => {
      if (id === "0") {
         setClient({
            _id: "",
            name: "",
            phoneNumber: "",
            address: "",
            cuil: "",
            cp: "",
            province: "",
            city: "",
         });
         return;
      }
      const selected = clients?.find((c) => c._id === id);
      if (selected) setClient(selected);
   };

   return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
         <div className="xl:col-span-6 flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
               <label
                  htmlFor="client"
                  className="field-label"
               >
                  Cliente
               </label>
               <Link
                  to="/clients"
                  className="inline-flex items-center gap-1 text-sm font-medium text-vida-loca-800 hover:underline underline-offset-4"
               >
                  <PlusIcon className="size-4" />
                  Nuevo cliente
               </Link>
            </div>
            <select
               id="client"
               className={`field ${
                  errors.client ? "field-error" : ""
               }`}
               onChange={(e) => handleChangeClient(e.target.value)}
            >
               <option value="0" className="text-stone-500 bg-white">
                  Elegí un cliente
               </option>
               {clients?.map((c) => (
                  <option key={c._id} value={c._id} className="bg-white">
                     {c.name}
                  </option>
               ))}
            </select>
            {errors.client && (
               <p className="field-error-text">{errors.client}</p>
            )}
         </div>

         <div className="xl:col-span-6">
            <fieldset className="grid grid-cols-2 md:grid-cols-4 gap-4">
               <div className="col-span-2 md:col-span-1 flex flex-col gap-1.5">
                  <label htmlFor="fecha" className="field-label">
                     Fecha de venta
                  </label>
                  <input
                     type="date"
                     id="fecha"
                     className={`field ${errors.fecha ? "field-error" : ""}`}
                     value={fecha}
                     max={maxFecha}
                     onChange={(e) => setFecha(e.target.value)}
                  />
                  {errors.fecha && <p className="field-error-text">{errors.fecha}</p>}
               </div>
               <div className="flex flex-col gap-1.5">
                  <label
                     htmlFor="iva"
                     className="field-label"
                  >
                     IVA
                  </label>
                  <select
                     id="iva"
                     className="field"
                     onChange={(e) => setIva(e.target.value === "true")}
                  >
                     <option value="false" className="bg-white">
                        No
                     </option>
                     <option value="true" className="bg-white">
                        Sí
                     </option>
                  </select>
               </div>
               <div className="flex flex-col gap-1.5">
                  <label
                     htmlFor="dto"
                     className="field-label"
                  >
                     Descuento
                  </label>
                  <div className="relative">
                     <input
                        type="text"
                        inputMode="decimal"
                        id="dto"
                        className={`field pr-8 ${
                           errors.dto ? "field-error" : ""
                        }`}
                        placeholder="0"
                        onChange={(e) => setDto(parseDecimal(e.target.value) || 0)}
                     />
                     <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone-400">
                        %
                     </span>
                  </div>
                  {errors.dto && (
                     <p className="field-error-text">{errors.dto}</p>
                  )}
               </div>

               <div className="col-span-2 md:col-span-1 flex flex-col gap-1.5">
                  <label
                     htmlFor="type"
                     className="field-label whitespace-nowrap"
                  >
                     Tipo de venta
                  </label>
                  <select
                     id="type"
                     className={`field ${
                        errors.type ? "field-error" : ""
                     }`}
                     onChange={(e) => setType(e.target.value as SaleType)}
                  >
                     <option value="wholesale" className="bg-white">
                        Mayorista
                     </option>
                     <option value="retail" className="bg-white">
                        Minorista
                     </option>
                     <option value="mercadoLibre" className="bg-white">
                        Mercado Libre
                     </option>
                  </select>
                  {errors.type && (
                     <p className="field-error-text">{errors.type}</p>
                  )}
               </div>
            </fieldset>
         </div>
      </div>
   );
}
