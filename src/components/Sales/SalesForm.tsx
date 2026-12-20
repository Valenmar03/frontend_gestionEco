import { useEffect, useState } from "react";
import SalesFormFields from "./SalesFormFields";
import SalesFormProds from "./SalesFormProds";
import { Client, Product, SaleType } from "../../types";
import { createSale } from "../../api/SalesAPI";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { formatCurrency } from "../../helpers";

type prodArrayType = { product: Product; quantity: number };

export default function SalesForm() {
  const [client, setClient] = useState<Client>({
    _id: "", name: "", phoneNumber: "", address: "", cuil: "", cp: "", province: "", city: "",
  });
  const [iva, setIva] = useState(false);
  const [dto, setDto] = useState(0);
  const [type, setType] = useState<SaleType>("wholesale");
  const todayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const [fecha, setFecha] = useState(todayStr());
  const [prodArray, setProdArray] = useState<prodArrayType[]>([]);

  const emptyErrors = { client: "", dto: "", type: "", product: "", fecha: "" };
  const [errors, setErrors] = useState(emptyErrors);
  const [subTotal, setSubTotal] = useState(0);
  const [total, setTotal] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const subtotal = prodArray.reduce((acc, p) =>
      acc + (p.product.revenuePercentage[type] * p.product.cost + p.product.cost) * p.quantity
    , 0);
    setSubTotal(subtotal);
    const discount = (subtotal * dto) / 100;
    const t = subtotal - discount;
    setTotal(iva ? t * 1.21 : t);
  }, [iva, dto, type, prodArray]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = { ...emptyErrors };

    if (!fecha) newErrors.fecha = "Debe ingresar la fecha de la venta";
    else if (fecha > todayStr()) newErrors.fecha = "La fecha no puede ser futura";
    if (!client._id) newErrors.client = "Debe ingresar un cliente";
    if (dto >= 100 || dto < 0) newErrors.dto = "Revise el descuento";
    if (client.name === "Mercado Libre" && type !== "mercadoLibre") newErrors.type = "El cliente es Mercado Libre";
    if (client.name !== "Mercado Libre" && type === "mercadoLibre") newErrors.type = "El cliente NO es Mercado Libre";
    if (prodArray.find((p) => p.quantity <= 0)) newErrors.product = "Los productos deben tener más de 0 unidades";
    if (prodArray.length === 0) newErrors.product = "Debe ingresar al menos un producto";

    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) return;

    try {
      const products = prodArray.map((p) => ({
        product: p.product._id,
        quantity: p.quantity,
        unitPrice: p.product.revenuePercentage[type] * p.product.cost + p.product.cost,
      }));
      const sale = {
        type,
        client: {
          _id: client._id, name: client.name, phoneNumber: client.phoneNumber, address: client.address,
          cuil: client.cuil, cp: client.cp, province: client.province, city: client.city,
        },
        products,
        iva,
        discount: dto,
        // mediodía local para que la fecha no cambie de día por la zona horaria
        fecha: new Date(`${fecha}T12:00:00`).toISOString(),
      };
      const res = await createSale(sale);
      toast.success(res);
      navigate("/sales");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="panel">
      <div className="border-b border-stone-200 p-5 sm:p-6">
        <SalesFormFields
          setClient={setClient}
          setIva={setIva}
          setDto={setDto}
          setType={setType}
          fecha={fecha}
          maxFecha={todayStr()}
          setFecha={setFecha}
          errors={errors}
        />
      </div>

      <div className="border-b border-stone-200 p-5 sm:p-6">
        <SalesFormProds
          prodArray={prodArray}
          setProdArray={setProdArray}
          errors={errors}
          type={type}
        />
      </div>

      <div className="flex flex-col gap-4 bg-stone-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 rounded-b-xl">
        <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1 text-[0.95rem] tabular-nums sm:flex sm:items-baseline sm:gap-8">
          <div className="contents sm:block">
            <dt className="text-stone-500">Subtotal</dt>
            <dd className="text-right text-stone-900 sm:text-left">{formatCurrency(subTotal)}</dd>
          </div>
          <div className="contents sm:block">
            <dt className="text-stone-500">
              Total{iva ? " con IVA (21%)" : ""}
              {dto > 0 ? ` · ${dto}% dto.` : ""}
            </dt>
            <dd className="text-right text-xl font-semibold text-stone-900 sm:text-left">
              {formatCurrency(total)}
            </dd>
          </div>
        </dl>
        <button type="submit" className="btn btn-primary w-full px-6 sm:w-auto">
          Crear venta
        </button>
      </div>
    </form>
  );
}
