import { z } from 'zod'

//AUTH
export const authSchema = z.object({
    userName: z.string(),
    password: z.string(),
    confirmPassword: z.string()
})

type Auth = z.infer<typeof authSchema>
export type UserLoginForm = Pick<Auth, 'userName' | 'password'>

//USER

export const userSchema = authSchema.pick({
    userName: true
}).extend({
    _id: z.string()
})
export type User = z.infer<typeof userSchema>

// PRODUCTS
export const productSchema = z.object({
    _id: z.string(),
    type: z.string(),
    haveWeight: z.boolean(),
    weight: z.number(),
    stock: z.number(),
    cost: z.number(),
    revenuePercentage: z.object({
        wholesale: z.number(),
        retail: z.number(),
        mercadoLibre: z.number()
    }),
})
export type Product = z.infer<typeof productSchema>
export type CreateProductForm = Pick<Product, "type" | "haveWeight" | "weight" | "cost" | "revenuePercentage">
export type AddStockForm = {
    [key: string]: number
}


// CLIENTS
export const clientSchema = z.object({
    _id: z.string(),
    name: z.string(),
    phoneNumber: z.string(),
    address: z.string(),
    cuil: z.string(),
    cp: z.string(),
    province: z.string(),
    city: z.string()
})
export type Client = z.infer<typeof clientSchema>
export type CreateClientForm = Pick<Client, "name" | "phoneNumber" | "address" | "cuil" | "cp" | "province" | "city">



// SALES
export const saleProductSchema = z.object({
    product: z.string(),
    quantity: z.number(),
    unitPrice: z.number()
})
export const saleClientSchema = z.object({
    _id: z.string(),
    name: z.string(),
    phoneNumber: z.string(),
    address: z.string(),
    cuil: z.string(),
    cp: z.string(),
    province: z.string(),
    city: z.string()
})
export const saleTypeSchema = z.enum([
    "wholesale",
    "retail",
    "mercadoLibre"
]);
export const saleSchema = z.object({
    _id: z.string(),
    client: saleClientSchema,
    products: z.array(saleProductSchema),
    iva: z.boolean(),
    discount: z.number(),
    subtotal: z.object({
        gross: z.number(),
        net: z.number()
    }),
    total: z.object({
        gross: z.number(),
        net: z.number()
    }),    
    type: saleTypeSchema,
    fecha: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
})
export type Sale = z.infer<typeof saleSchema>
export type CreateSaleForm = Pick<Sale, 'client' | 'discount' | 'iva' | 'products' | 'type' > & { fecha?: string }
export type SaleType = z.infer<typeof saleTypeSchema>



//EXPENSES
export const expenseSchema = z.object({
    _id: z.string(),
    description: z.string(),
    beneficiario: z.string().optional(),
    amount: z.number(),
    date: z.string(),
    category: z.string(),
    notes: z.string()
})
export type Expense = z.infer<typeof expenseSchema>
export type CreateExpenseForm = Pick<Expense, "description" | "beneficiario" | "amount" | "category" | "date" | "notes">


//CONFIGURACIÓN
export type Configuracion = {
    iibbPorcentaje: number
    validezPresupuestoDias: number
}


//MOVIMIENTOS DE STOCK
export type StockMovement = {
    _id: string
    product: string
    productLabel: string
    tipo: "venta" | "anulacion_venta" | "edicion_venta" | "recepcion" | "correccion"
    cantidad: number
    stockResultante: number
    motivo?: string
    usuario?: { userName?: string }
    createdAt: string
}
