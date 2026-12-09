import { Sale } from "../../types";

/** Colores de badge por canal de venta, compartidos en ventas e inicio. */
export const channelBadge: Record<Sale["type"], string> = {
   wholesale: "bg-vida-loca-50 text-vida-loca-800 ring-vida-loca-700/15",
   retail: "bg-sapphire-50 text-sapphire-800 ring-sapphire-700/15",
   mercadoLibre: "bg-amber-50 text-amber-800 ring-amber-600/20",
};
