import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { pages } from "../data";
import PageHeader from "../components/ui/PageHeader";
import { getConfig, updateConfig } from "../api/configAPI";

export default function SettingsView() {
   const page = pages.find((p) => p.title === "Configuración");
   const queryClient = useQueryClient();
   const { data } = useQuery({ queryKey: ["config"], queryFn: getConfig });

   // Se editan como texto para aceptar coma decimal (3,5)
   const [iibb, setIibb] = useState("");
   const [validez, setValidez] = useState("");

   useEffect(() => {
      if (data) {
         setIibb(String(data.iibbPorcentaje).replace(".", ","));
         setValidez(String(data.validezPresupuestoDias));
      }
   }, [data]);

   const { mutate, isPending } = useMutation({
      mutationFn: updateConfig,
      onSuccess: () => {
         toast.success("Configuración guardada");
         queryClient.invalidateQueries({ queryKey: ["config"] });
      },
      onError: (error: Error) => toast.error(error.message),
   });

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const iibbPorcentaje = Number(iibb.replace(",", "."));
      const validezPresupuestoDias = Number(validez);
      if (!Number.isFinite(iibbPorcentaje) || iibbPorcentaje < 0 || iibbPorcentaje > 100) {
         toast.error("IIBB debe ser un porcentaje entre 0 y 100");
         return;
      }
      if (!Number.isInteger(validezPresupuestoDias) || validezPresupuestoDias < 1) {
         toast.error("Los días de validez deben ser un entero mayor a 0");
         return;
      }
      mutate({ iibbPorcentaje, validezPresupuestoDias });
   };

   return (
      <>
         <PageHeader title={page?.title ?? "Configuración"} description={page?.description} />
         <form onSubmit={handleSubmit} className="panel max-w-xl space-y-5 p-5 sm:p-6" noValidate>
            <div className="flex flex-col gap-1.5">
               <label htmlFor="iibb" className="field-label">
                  Ingresos Brutos (IIBB)
               </label>
               <div className="relative">
                  <input
                     id="iibb"
                     inputMode="decimal"
                     className="field pr-8"
                     value={iibb}
                     onChange={(e) => setIibb(e.target.value)}
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone-400">%</span>
               </div>
            </div>
            <div className="flex flex-col gap-1.5">
               <label htmlFor="validez" className="field-label">
                  Validez del presupuesto (días)
               </label>
               <input
                  id="validez"
                  inputMode="numeric"
                  className="field"
                  value={validez}
                  onChange={(e) => setValidez(e.target.value)}
               />
            </div>
            <button type="submit" disabled={isPending} className="btn btn-primary w-full sm:w-auto">
               Guardar
            </button>
         </form>
      </>
   );
}
