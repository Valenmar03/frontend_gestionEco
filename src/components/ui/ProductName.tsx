import { Product } from "../../types";

export function productLabel(p: Pick<Product, "type" | "weight" | "haveWeight">) {
   return `${p.type} x ${p.weight} ${p.haveWeight ? "kg" : "mL"}`;
}
