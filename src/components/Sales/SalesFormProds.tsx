import { Product, SaleType } from "../../types";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../api/productAPI";
import { CheckIcon } from "@heroicons/react/20/solid";
import { TrashIcon } from "@heroicons/react/24/outline";
import SearchInput from "../ui/SearchInput";
import { formatCurrency } from "../../helpers";
import { useState } from "react";

type prodArrayType = { product: Product; quantity: number };
type SalesFormProdsProps = {
  prodArray: prodArrayType[];
  setProdArray: React.Dispatch<React.SetStateAction<prodArrayType[]>>;
  errors: { product: string };
  type: SaleType;
};

export default function SalesFormProds({ prodArray, setProdArray, errors, type }: SalesFormProdsProps) {
  const { data: products } = useQuery({ queryKey: ["products"], queryFn: getProducts });
  const [search, setSearch] = useState("");

  const handleAddProduct = (id: Product["_id"]) => {
    const isAlready = prodArray.find((p) => p.product._id === id);
    if (isAlready) { setProdArray(prodArray.filter((p) => p.product._id !== id)); return; }
    const found = products?.find((p) => p._id === id);
    if (found) setProdArray([...prodArray, { product: found, quantity: 0 }]);
  };

  const handleChangeQty = (id: Product["_id"], qty: number) => {
    if (qty < 0) return;
    setProdArray(prodArray.map((p) => (p.product._id === id ? { ...p, quantity: qty } : p)));
  };

  const handleDelete = (id: Product["_id"]) => {
    setProdArray(prodArray.filter((p) => p.product._id !== id));
  };

  const filteredProducts = products?.filter((p) =>
    `${p.type} ${p.weight}`.toLowerCase().includes(search.toLowerCase())
  );

  const label = (p: Product) => `${p.type} x ${p.weight} ${p.haveWeight ? "kg" : "mL"}`;
  const price = (p: Product) => p.revenuePercentage[type] * p.cost + p.cost;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="flex flex-col gap-3" aria-labelledby="add-products">
        <h3 id="add-products" className="text-base font-semibold text-stone-900">
          Agregar productos
        </h3>
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Buscar por tipo o peso"
          className="sm:w-full"
        />
        <ul className="max-h-[320px] divide-y divide-stone-100 overflow-y-auto rounded-lg border border-stone-200">
          {filteredProducts?.map((product) => {
            const isSelected = prodArray.some((p) => p.product._id === product._id);
            const outOfStock = product.stock <= 0;
            return (
              <li key={product._id}>
                <button
                  type="button"
                  onClick={() => handleAddProduct(product._id)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-[0.95rem] transition-colors duration-100 ${
                    isSelected ? "bg-vida-loca-50" : "hover:bg-stone-50"
                  }`}
                >
                  <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded border ${
                      isSelected
                        ? "border-vida-loca-700 bg-vida-loca-700 text-white"
                        : "border-stone-300 bg-white"
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected && <CheckIcon className="size-3.5" />}
                  </span>
                  <span className="min-w-0 flex-1 text-stone-900">{label(product)}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      outOfStock ? "font-semibold text-red-600" : "text-stone-500"
                    }`}
                  >
                    {outOfStock ? "Sin stock" : `${product.stock} en stock`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="selected-products">
        <h3 id="selected-products" className="text-base font-semibold text-stone-900">
          Productos de la venta
        </h3>
        <div
          className={`flex-1 rounded-lg border ${
            errors.product ? "border-red-400" : "border-stone-200"
          }`}
        >
          {prodArray.length === 0 ? (
            <p className="flex h-full min-h-32 items-center justify-center p-6 text-center text-[0.95rem] text-stone-500">
              Elegí productos de la lista para agregarlos.
            </p>
          ) : (
            <ul className="divide-y divide-stone-100">
              {prodArray.map(({ product, quantity }) => (
                <li
                  key={product._id}
                  className={`flex items-center gap-3 px-3 py-2.5 ${
                    errors.product && quantity === 0 ? "bg-red-50" : ""
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.95rem] font-medium text-stone-900">{label(product)}</p>
                    <p className="text-xs text-stone-500 tabular-nums">
                      {formatCurrency(price(product))} c/u
                      {quantity > 0 && ` · ${formatCurrency(price(product) * quantity)}`}
                    </p>
                  </div>
                  <label className="sr-only" htmlFor={`qty-${product._id}`}>
                    Cantidad de {label(product)}
                  </label>
                  <input
                    id={`qty-${product._id}`}
                    type="number"
                    min={0}
                    value={quantity}
                    onChange={(e) => handleChangeQty(product._id, Number(e.target.value))}
                    className="field w-20 py-1.5 text-right tabular-nums"
                  />
                  <button
                    type="button"
                    className="icon-btn icon-btn-danger"
                    onClick={() => handleDelete(product._id)}
                    aria-label={`Quitar ${label(product)}`}
                  >
                    <TrashIcon className="size-5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {errors.product && <p className="field-error-text">{errors.product}</p>}
      </section>
    </div>
  );
}
