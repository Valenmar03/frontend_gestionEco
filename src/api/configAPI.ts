import api from "../lib/axios";
import { isAxiosError } from "axios";
import { Configuracion } from "../types";

export async function getConfig() {
   try {
      const { data } = await api<Configuracion>("/config");
      return data;
   } catch (error) {
      if (isAxiosError(error) && error.response) {
         throw new Error(error.response.data?.message ?? "Error al obtener la configuración");
      }
      throw error;
   }
}

export async function updateConfig(formData: Configuracion) {
   try {
      const { data } = await api.put<Configuracion>("/config", formData);
      return data;
   } catch (error) {
      if (isAxiosError(error) && error.response) {
         const errors = error.response.data?.errors;
         throw new Error(errors?.[0]?.msg ?? error.response.data?.message ?? "Error al guardar");
      }
      throw error;
   }
}
