import { SaleType } from "../types";

export function formatCurrency(price: number) {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency', currency: 'ARS'
    }).format(price);
}

export const translateType = (type: SaleType) => {
    if(type === "wholesale") return "Mayorista"
    if(type === "retail") return "Minorista"
    if(type === "mercadoLibre") return "Mercado Libre"
}

export const formatDate = (date: string) => {
    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    };
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString('es-AR', options);
}

export const formatDateDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    };
    return date.toLocaleDateString('es-AR', options);
}

const MONTHS = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];

export function formatYMD(ymd: string) {
  const [y, m, d] = ymd.split("-");
  void y;
  return `${d.padStart(2, "0")} ${MONTHS[Number(m) - 1]}`;
}

/** Umbral único de stock bajo (Inicio y Control de stock). Agotado = 0. */
export const LOW_STOCK_THRESHOLD = 5;
export const isLowStock = (stock: number) => stock <= LOW_STOCK_THRESHOLD;

/** Convierte "3,5" o "3.5" en 3.5. Devuelve NaN si no es un número. */
export function parseDecimal(value: string | number) {
    if (typeof value === "number") return value;
    const t = value.trim();
    const clean = t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t;
    return clean === "" ? NaN : Number(clean);
}

/** Muestra un número con coma decimal (es-AR), sin ceros de más. */
export function formatDecimal(value: number, maxDecimals = 2) {
    return new Intl.NumberFormat("es-AR", { maximumFractionDigits: maxDecimals }).format(value);
}

/** 0.155 -> "15,5%" */
export function formatPercent(fraction: number, maxDecimals = 1) {
    return `${formatDecimal(fraction * 100, maxDecimals)}%`;
}

/** Fracción -> número de porcentaje sin ruido de punto flotante (0.29 -> 29). */
export const toPercentValue = (fraction: number) => Math.round(fraction * 100 * 1e6) / 1e6;
