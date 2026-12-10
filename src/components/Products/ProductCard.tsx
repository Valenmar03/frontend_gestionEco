import { useLocation, useNavigate } from "react-router-dom";
import { Product } from "../../types";
import { formatCurrency, formatPercent } from "../../helpers";
import RowActions from "../ui/RowActions";
import { productLabel } from "../ui/ProductName";

function PriceCell({ cost, margin }: { cost: number; margin: number }) {
   return (
      <td className="num">
         <span className="text-stone-900">{formatCurrency(cost * margin + cost)}</span>
         <span className="ml-1.5 text-xs text-stone-500">({formatPercent(margin)})</span>
      </td>
   );
}

export default function ProductCard(product: Product) {
   const navigate = useNavigate();
   const location = useLocation();
   const { cost, revenuePercentage } = product;
   const name = productLabel(product);

   return (
      <tr>
         <td className="sticky-col font-medium text-stone-900">{name}</td>
         <td className="num text-stone-600">{formatCurrency(cost)}</td>
         <PriceCell cost={cost} margin={revenuePercentage.wholesale} />
         <PriceCell cost={cost} margin={revenuePercentage.retail} />
         <PriceCell cost={cost} margin={revenuePercentage.mercadoLibre} />
         <td className="text-right">
            <RowActions
               label={name}
               onEdit={() => navigate(`${location.pathname}?productId=${product._id}`)}
               onDelete={() =>
                  navigate(`${location.pathname}?confirmDelete=${product._id}`)
               }
            />
         </td>
      </tr>
   );
}
