/**
 * Skeletons de carga con la forma del contenido real de cada pantalla.
 * Reemplazan al spinner redondo: mientras llegan los datos se ve la estructura
 * (encabezados de tabla, filas, tarjetas) y no salta el layout al cargar.
 */

type BoneProps = { className?: string; dark?: boolean };

/** Bloque base. Por defecto tiene la altura de una línea de texto. */
export function Bone({ className = "h-3.5", dark = false }: BoneProps) {
   return <span aria-hidden="true" className={`skeleton ${dark ? "skeleton-on-dark" : ""} ${className}`} />;
}

/** Envuelve un skeleton para lectores de pantalla: anuncia "Cargando…" una sola vez. */
function Loading({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
   return (
      <div role="status" aria-live="polite" aria-busy="true" className={className}>
         <span className="sr-only">{label}</span>
         {children}
      </div>
   );
}

// Anchos variados para que las filas no parezcan una grilla perfecta.
const TEXT_WIDTHS = ["w-40", "w-28", "w-36", "w-24", "w-44", "w-32", "w-20"];
const NUM_WIDTHS = ["w-20", "w-16", "w-24", "w-[4.5rem]", "w-14"];
const pick = (list: string[], row: number, col: number) => list[(row * 3 + col * 2) % list.length];

/* ------------------------------------------------------------------ */
/* Tablas                                                              */
/* ------------------------------------------------------------------ */

export type SkeletonColumn = {
   /** Texto del encabezado real. Vacío = columna de acciones (solo para lectores de pantalla). */
   label: string;
   /** actions = editar/borrar (dos íconos) · button = un botón con texto */
   kind?: "text" | "strong" | "num" | "badge" | "actions" | "button";
   /** Clases responsive de la columna real, p. ej. "hidden md:table-cell". */
   responsive?: string;
   sticky?: boolean;
};

function Cell({ col, row, index }: { col: SkeletonColumn; row: number; index: number }) {
   switch (col.kind) {
      case "num":
         return <Bone className={`my-1 ml-auto h-3.5 ${pick(NUM_WIDTHS, row, index)}`} />;
      case "badge":
         return <Bone className="my-0.5 h-5 w-[5.5rem] rounded-full" />;
      case "actions":
         return (
            <span className="flex justify-end gap-1">
               <Bone className="size-9 rounded-lg !bg-stone-100" />
               <Bone className="size-9 rounded-lg !bg-stone-100" />
            </span>
         );
      case "button":
         return <Bone className="ml-auto h-8 w-36 rounded-lg !bg-stone-100" />;
      case "strong":
         return <Bone className={`my-1 h-3.5 !bg-stone-300/60 ${pick(TEXT_WIDTHS, row, index)}`} />;
      default:
         return <Bone className={`my-1 h-3.5 ${pick(TEXT_WIDTHS, row, index)}`} />;
   }
}

/** Tabla con los encabezados reales y filas de bloques. */
export function TableSkeletonBody({ columns, rows = 6 }: { columns: SkeletonColumn[]; rows?: number }) {
   const thClass = (c: SkeletonColumn) =>
      [
         c.sticky && "sticky-col",
         c.kind === "num" && "num",
         (c.kind === "actions" || c.kind === "button") && "text-right",
         c.responsive,
      ]
         .filter(Boolean)
         .join(" ");
   const tdClass = (c: SkeletonColumn) => [c.sticky && "sticky-col", c.responsive].filter(Boolean).join(" ");

   return (
      <table className="data-table">
         <thead>
            <tr>
               {columns.map((c, i) => (
                  <th key={i} className={thClass(c)}>
                     {c.label ? c.label : <span className="sr-only">Acciones</span>}
                  </th>
               ))}
            </tr>
         </thead>
         <tbody>
            {Array.from({ length: rows }, (_, r) => (
               // Las filas se van apagando hacia abajo: se lee como "lista que continúa".
               <tr key={r} className="hover:!bg-transparent" style={{ opacity: 1 - r * (0.5 / rows) }}>
                  {columns.map((c, i) => (
                     <td key={i} className={tdClass(c)}>
                        <Cell col={c} row={r} index={i} />
                     </td>
                  ))}
               </tr>
            ))}
         </tbody>
      </table>
   );
}

/** Panel de listado: barra con resumen + buscador, y la tabla. Igual que Ventas, Clientes, Productos, etc. */
export function TableSkeleton({
   columns,
   rows = 8,
   label = "Cargando…",
   summaryWidth = "w-48",
}: {
   columns: SkeletonColumn[];
   rows?: number;
   label?: string;
   summaryWidth?: string;
}) {
   return (
      <Loading label={label} className="panel overflow-hidden">
         <div className="flex flex-col gap-3 border-b border-stone-200 p-4 sm:flex-row sm:items-center sm:justify-between">
            <Bone className={`h-3.5 ${summaryWidth}`} />
            <Bone className="h-[2.75rem] w-full rounded-lg !bg-stone-100 sm:w-80" />
         </div>
         <div className="w-full overflow-x-auto">
            <TableSkeletonBody columns={columns} rows={rows} />
         </div>
      </Loading>
   );
}

/* ------------------------------------------------------------------ */
/* Bloques chicos                                                      */
/* ------------------------------------------------------------------ */

/** Etiqueta chica + número grande, como las métricas del inicio. */
function StatBones({ hint = false }: { hint?: boolean }) {
   return (
      <div className="px-5 py-4">
         <Bone className="mt-1 h-3 w-24" />
         <Bone className="mt-3 h-7 w-36 !bg-stone-300/60" />
         {hint && <Bone className="mt-3 h-3 w-40 !bg-stone-100" />}
      </div>
   );
}

/** Fila de 4 métricas del inicio. */
export function StatRowSkeleton() {
   return (
      <Loading
         label="Cargando resumen del mes…"
         className="panel mb-6 grid grid-cols-1 gap-px overflow-hidden bg-stone-200 sm:grid-cols-2 xl:grid-cols-4 [&>div]:bg-white"
      >
         <StatBones hint />
         <StatBones />
         <StatBones hint />
         <StatBones hint />
      </Loading>
   );
}

/** Gráfico de torta (anillo) con su leyenda. */
export function DonutSkeleton() {
   return (
      <Loading label="Cargando gráfico…" className="flex h-[240px] flex-col items-center justify-center gap-5">
         <span
            aria-hidden="true"
            className="skeleton size-[190px] !rounded-full [mask:radial-gradient(circle,transparent_59px,#000_60px)]"
         />
         <span className="flex gap-4">
            {["w-24", "w-20", "w-28"].map((w) => (
               <span key={w} className="flex items-center gap-1.5">
                  <Bone className="size-2 rounded-full" />
                  <Bone className={`h-3 ${w}`} />
               </span>
            ))}
         </span>
      </Loading>
   );
}

/** Lista de producto + etiqueta (stock bajo). */
export function BadgeListSkeleton({ rows = 5 }: { rows?: number }) {
   return (
      <Loading label="Cargando productos…">
         <ul className="-my-2 divide-y divide-stone-100">
            {Array.from({ length: rows }, (_, r) => (
               <li key={r} className="flex items-center justify-between gap-4 py-2.5">
                  <Bone className={`h-3.5 ${pick(TEXT_WIDTHS, r, 0)}`} />
                  <Bone className="h-5 w-14 rounded-full" />
               </li>
            ))}
         </ul>
      </Loading>
   );
}

/** Barras horizontales con nombre y monto (costos por categoría). */
export function BarsSkeleton({ rows = 4 }: { rows?: number }) {
   const fills = ["w-full", "w-3/5", "w-2/5", "w-1/4", "w-1/6"];
   return (
      <Loading label="Cargando categorías…" className="space-y-3">
         {Array.from({ length: rows }, (_, r) => (
            <div key={r}>
               <div className="mb-2 flex justify-between">
                  <Bone className={`h-3 ${pick(TEXT_WIDTHS, r, 1)}`} />
                  <Bone className="h-3 w-24" />
               </div>
               <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                  <Bone className={`h-full rounded-full ${fills[r % fills.length]}`} />
               </div>
            </div>
         ))}
      </Loading>
   );
}

/** Tabla sin panel alrededor (p. ej. el historial de stock dentro de un modal). */
export function InlineTableSkeleton({
   columns,
   rows = 6,
   label = "Cargando…",
   className = "",
}: {
   columns: SkeletonColumn[];
   rows?: number;
   label?: string;
   className?: string;
}) {
   return (
      <Loading label={label} className={`overflow-x-auto ${className}`}>
         <TableSkeletonBody columns={columns} rows={rows} />
      </Loading>
   );
}

/** Tabla chica dentro de una sección del inicio (últimas ventas). */
export function SectionTableSkeleton({ columns, rows = 5 }: { columns: SkeletonColumn[]; rows?: number }) {
   return (
      <Loading label="Cargando ventas…" className="-mx-5 -my-5 overflow-x-auto">
         <TableSkeletonBody columns={columns} rows={rows} />
      </Loading>
   );
}

/* ------------------------------------------------------------------ */
/* Pantallas                                                           */
/* ------------------------------------------------------------------ */

/** Detalle de una venta: encabezado, cliente y tabla de productos. */
export function SaleDetailSkeleton() {
   return (
      <Loading label="Cargando venta…" className="panel">
         <div className="flex flex-col gap-4 border-b border-stone-200 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
            <div>
               <div className="flex items-center gap-2">
                  <Bone className="my-1 h-5 w-40 !bg-stone-300/60" />
                  <Bone className="h-5 w-20 rounded-full" />
               </div>
               <Bone className="mt-2.5 h-3 w-24" />
            </div>
            <div className="flex flex-col-reverse gap-2 sm:flex-row">
               <Bone className="h-[2.75rem] w-full rounded-lg !bg-stone-100 sm:w-32" />
               <Bone className="h-[2.75rem] w-full rounded-lg sm:w-56" />
            </div>
         </div>
         <div className="grid gap-2 border-b border-stone-200 p-5 sm:p-6">
            <Bone className="h-3 w-14" />
            <Bone className="my-1 h-6 w-64 max-w-full !bg-stone-300/60" />
            <Bone className="h-3 w-80 max-w-full" />
         </div>
         <div className="overflow-x-auto">
            <TableSkeletonBody
               rows={3}
               columns={[
                  { label: "Producto", kind: "strong" },
                  { label: "Cantidad", kind: "num" },
                  { label: "Precio unitario", kind: "num" },
                  { label: "Importe", kind: "num" },
               ]}
            />
         </div>
         <div className="border-t border-stone-200 p-5 sm:p-6">
            <div className="ml-auto grid max-w-sm grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3">
               <Bone className="h-3 w-20" />
               <Bone className="h-3.5 w-24" />
               <Bone className="h-3 w-28" />
               <Bone className="h-3.5 w-20" />
               <Bone className="h-3 w-10" />
               <Bone className="h-3.5 w-20" />
               <div className="col-span-2 border-t border-stone-200" />
               <Bone className="h-3.5 w-24 !bg-stone-300/60" />
               <Bone className="h-5 w-28 !bg-stone-300/60" />
               <Bone className="h-3 w-20" />
               <Bone className="h-3.5 w-24" />
            </div>
         </div>
      </Loading>
   );
}

/** Sección con título (panel con encabezado). */
function SectionShell({ titleWidth = "w-48", children }: { titleWidth?: string; children: React.ReactNode }) {
   return (
      <section className="panel">
         <div className="border-b border-stone-200 px-5 py-4">
            <Bone className={`h-3.5 ${titleWidth} !bg-stone-300/60`} />
         </div>
         <div className="p-5">{children}</div>
      </section>
   );
}

/** Resumen financiero: tarjetas de métricas + secciones de análisis. */
export function FinancialSummarySkeleton() {
   return (
      <Loading label="Cargando resumen financiero…" className="space-y-6">
         <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 5 }, (_, i) => (
               <div key={i} className="panel flex items-center justify-between gap-3 px-5 py-4">
                  <div>
                     <Bone className="mt-1 h-3 w-28" />
                     <Bone className={`mt-3 h-7 !bg-stone-300/60 ${["w-40", "w-36", "w-32", "w-36", "w-40"][i]}`} />
                  </div>
                  <Bone className="size-5 rounded !bg-stone-100" />
               </div>
            ))}
         </div>
         <SectionShell titleWidth="w-44">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
               {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="flex flex-col gap-1 rounded-lg bg-stone-50 p-4">
                     <Bone className="my-1 h-3 w-24" />
                     <Bone className={`my-1 h-5 !bg-stone-300/60 ${pick(NUM_WIDTHS, i, 0)}`} />
                     <Bone className="mt-1 h-2.5 w-28 !bg-stone-200/50" />
                  </div>
               ))}
            </div>
         </SectionShell>
         <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <SectionShell titleWidth="w-56">
               {/* Gráfico de barras: columnas de alturas distintas apoyadas en la base */}
               <div className="flex h-56 items-end gap-6 border-b border-stone-200 px-4">
                  {["h-4/5", "h-3/5", "h-2/5", "h-1/3", "h-1/5", "h-[12%]"].map((h, i) => (
                     <Bone key={i} className={`flex-1 rounded-b-none rounded-t-md ${h}`} />
                  ))}
               </div>
            </SectionShell>
            <SectionShell titleWidth="w-36">
               {/* Tabla de márgenes: Canal · Ventas · Bruto · Neto · Margen · % del total */}
               <div className="grid grid-cols-[1.4fr_0.6fr_1fr_1fr_0.8fr_0.8fr] items-center gap-x-4 gap-y-4">
                  {["w-12", "mx-auto w-10", "ml-auto w-10", "ml-auto w-10", "ml-auto w-12", "ml-auto w-16"].map((w, i) => (
                     <Bone key={`h${i}`} className={`h-3 !bg-stone-200/50 ${w}`} />
                  ))}
                  {Array.from({ length: 3 }, (_, r) => (
                     <div key={r} className="contents">
                        <Bone className={`h-3.5 ${["w-20", "w-24", "w-28"][r]}`} />
                        <Bone className="mx-auto h-3.5 w-6" />
                        <Bone className={`ml-auto h-3.5 ${pick(NUM_WIDTHS, r, 1)}`} />
                        <Bone className={`ml-auto h-3.5 ${pick(NUM_WIDTHS, r, 2)}`} />
                        <Bone className="ml-auto h-3.5 w-10" />
                        <Bone className="ml-auto h-3.5 w-10" />
                     </div>
                  ))}
               </div>
            </SectionShell>
         </div>
         <SectionShell titleWidth="w-44">
            <BarsSkeleton />
         </SectionShell>
      </Loading>
   );
}

/**
 * Estructura completa de la app mientras se verifica la sesión:
 * barra superior, menú lateral y un encabezado de página.
 */
export function AppShellSkeleton() {
   return (
      <Loading label="Cargando…" className="min-h-screen">
         <div className="fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-stone-200 bg-white px-3 sm:px-5">
            <div className="flex items-center gap-3 sm:gap-4">
               <Bone className="size-10 rounded-lg !bg-stone-100" />
               <Bone className="h-8 w-32" />
            </div>
            <div className="flex items-center gap-3">
               <Bone className="hidden h-3.5 w-28 sm:block" />
               <Bone className="h-9 w-20 rounded-lg !bg-stone-100 sm:w-36" />
            </div>
         </div>
         <div className="fixed top-16 bottom-0 left-0 hidden w-64 bg-vida-loca-900 p-3 sm:block">
            <div className="flex flex-col gap-1">
               {["w-12", "w-16", "w-20", "w-24", "w-[4.5rem]", "w-28", "w-24", "w-20"].map((w, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg px-3 py-3">
                     <Bone dark className="size-5 rounded-md" />
                     <Bone dark className={`h-3.5 ${w}`} />
                  </div>
               ))}
            </div>
         </div>
         <div className="pt-16 sm:ml-64">
            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
               <Bone className="h-7 w-40 !bg-stone-300/60" />
               <Bone className="mt-3 h-3.5 w-64 max-w-full" />
               <div className="panel mt-8 grid grid-cols-1 gap-px overflow-hidden bg-stone-200 sm:grid-cols-2 xl:grid-cols-4 [&>div]:bg-white">
                  <StatBones hint />
                  <StatBones />
                  <StatBones hint />
                  <StatBones hint />
               </div>
            </div>
         </div>
      </Loading>
   );
}
