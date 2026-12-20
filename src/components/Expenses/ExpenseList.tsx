import { useEffect, useMemo, useState } from "react";
import ModalComponent from "../ModalComponent";
import SearchInput from "../ui/SearchInput";
import ModalHeader from "../ui/ModalHeader";
import EmptyRow from "../ui/EmptyRow";
import { formatCurrency } from "../../helpers";
import { useLocation, useNavigate } from "react-router-dom";
import { getExpensesByMonth } from "../../api/expensesAPI";
import { useQuery } from "@tanstack/react-query";
import { Expense } from "../../types";
import ExpenseRow from "./ExpenseRow";
import { TableSkeleton } from "../ui/Skeleton";
import DeleteExpenseModal from "./DeleteExpenseModal";
import UpdateExpenseForm from "./UpdateExpenseForm";

export default function ExpenseList({ date } : {date: string}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [expenseData, setExpenseData] = useState<Expense | null>(null);

  const [ year, month ] = date.split("-")

  const navigate = useNavigate();
  const location = useLocation();

  const { data: expenses = [], isError, isLoading } = useQuery({
    queryKey: ["expenses", date],
    queryFn: () => getExpensesByMonth(+month, +year),
  });

  const queryParams = new URLSearchParams(location.search);
  const expenseId = queryParams.get("expenseId");
  const confirmDelete = queryParams.get("confirmDelete");

  useEffect(() => {
    if (expenseId || confirmDelete) {
      setIsOpen(true);
      const id = expenseId ?? confirmDelete ?? "";
      setExpenseData(expenses.find((e) => e._id === id) ?? null);
    }
  }, [expenseId, confirmDelete, expenses]);

  useEffect(() => {
    if (!isOpen) navigate("", { replace: true });
  }, [isOpen, navigate]);

  const filteredExpenses = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return expenses;
    return expenses.filter((e) =>
      `${e.description ?? ""} ${e.beneficiario ?? ""}`.toLowerCase().includes(q)
    );
  }, [expenses, search]);

  if (isLoading)
    return (
      <TableSkeleton
        label="Cargando costos fijos…"
        columns={[
          { label: "Fecha" },
          { label: "Concepto", kind: "strong" },
          { label: "Categoría", kind: "badge" },
          { label: "Monto", kind: "num" },
          { label: "", kind: "actions" },
        ]}
      />
    );
  if (isError) return <p className="panel p-6 text-red-600">Error al cargar los costos fijos</p>;

  const total = filteredExpenses.reduce((acc, e) => acc + e.amount, 0);

  return (
    <>
      <div className="panel overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-stone-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-stone-500">
            {filteredExpenses.length} costos fijos ·{" "}
            <span className="font-semibold text-stone-900 tabular-nums">{formatCurrency(total)}</span>
          </p>
          <SearchInput value={search} onChange={setSearch} placeholder="Buscar por concepto o beneficiario" />
        </div>
        <div className="w-full overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Concepto</th>
                <th>Categoría</th>
                <th className="num">Monto</th>
                <th className="text-right"><span className="sr-only">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.length > 0 ? (
                filteredExpenses.map((expense) => <ExpenseRow key={expense._id} {...expense} />)
              ) : (
                <EmptyRow colSpan={5}>
                  {search ? "No hay costos fijos que coincidan con la búsqueda" : "No hay costos fijos cargados en este mes"}
                </EmptyRow>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
        {expenseId && expenseData && (
          <>
            <ModalHeader
              title="Editar costo fijo"
              description="Actualizá los datos del costo fijo."
              onClose={() => setIsOpen(false)}
            />
            <UpdateExpenseForm expense={expenseData} setIsOpen={setIsOpen} />
          </>
        )}
        {confirmDelete && expenseData && (
          <DeleteExpenseModal expense={expenseData} setIsOpen={setIsOpen} />
        )}
      </ModalComponent>
    </>
  );
}
