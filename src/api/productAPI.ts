import { isAxiosError } from "axios";
import api from "../lib/axios";
import { CreateProductForm, Product, StockMovement } from "../types";


export async function createProduct(formData: CreateProductForm){
    try {
        const { data } = await api.post("/products", formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data)
        }
    }
}

export async function getProducts(){
    try {
        const { data } = await api<Product[]>("/products")
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data)
        }
    }
}

type UpdateProductType = {
    id: string;
    formData: CreateProductForm;
}
export async function updateProduct({id, formData}: UpdateProductType){
    try {
        const { data } = await api.put(`/products/${id}`, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            console.log(error)
            throw new Error(error.response.data)
        }
    }
}

export async function deleteProduct({id} : {id: string}){
    try {
        const { data } = await api.delete(`/products/${id}`)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data)
        }
    }
}

type AddStockType = {
    id: string;
    stock: number;
}
type StockChangePayload = {
    tipo: "recepcion" | "correccion";
    motivo?: string;
    items: AddStockType[];
}
export async function addStock(payload: StockChangePayload){
    try {
        const { data } = await api.patch(`/products/addStock`, payload)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            const d = error.response.data
            throw new Error(typeof d === "string" ? d : d?.errors?.[0]?.msg ?? d?.message ?? "Error al actualizar el stock")
        }
        throw error
    }
}

export async function getStockMovements(product?: string){
    try {
        const { data } = await api<StockMovement[]>(`/products/stock/movements`, { params: product ? { product } : {} })
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data?.message ?? "Error al obtener el historial")
        }
        throw error
    }
}