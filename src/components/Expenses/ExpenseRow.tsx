import { useLocation, useNavigate } from "react-router-dom";
import { Expense } from "../../types";
import { formatCurrency, formatYMD } from "../../helpers";
import RowActions from "../ui/RowActions";

export default function ExpenseRow(expense: Expense) {
   const navigate = useNavigate();
   const location = useLocation();

   return (
      <tr>
         <td className="tabular-nums text-stone-600">{formatYMD(expense.date)}</td>
         <td className="!whitespace-normal min-w-56">
            <span className="font-medium text-stone-900">{expense.description}</span>
            {expense.beneficiario && (
               <span className="block text-xs text-stone-500">{expense.beneficiario}</span>
            )}
            {expense.notes && (
               <span className="block text-xs text-stone-500">{expense.notes}</span>
            )}
         </td>
         <td>
            <span className="badge bg-stone-100 text-stone-700">{expense.category}</span>
         </td>
         <td className="num font-medium text-stone-900">{formatCurrency(expense.amount)}</td>
         <td className="text-right">
            <RowActions
               label={expense.description}
               onEdit={() => navigate(`${location.pathname}?expenseId=${expense._id}`)}
               onDelete={() => navigate(`${location.pathname}?confirmDelete=${expense._id}`)}
            />
         </td>
      </tr>
   );
}
