// views/ExpensesView.tsx
import { useState } from "react";
import { pages } from "../data";
import ModalComponent from "../components/ModalComponent";
import { PlusIcon } from "@heroicons/react/20/solid";
import PageHeader from "../components/ui/PageHeader";
import ModalHeader from "../components/ui/ModalHeader";
import ExpenseList from "../components/Expenses/ExpenseList";
import ExpenseForm from "../components/Expenses/ExpenseForm";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { CreateExpenseForm } from "../types";
import { createExpense } from "../api/expensesAPI";
import MonthYearPicker from "../components/MonthYearPicker";

export default function ExpensesView() {
   const page = pages.find((p) => p.title === "Costos fijos");
   const [isOpen, setIsOpen] = useState(false);

   const now = new Date();
   const [dateKey, setDateKey] = useState(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
   );

   const initialValues: CreateExpenseForm = {
      description: "",
      beneficiario: "",
      amount: 0,
      date: "",
      category: "",
      notes: "",
   };

   const {
      register,
      handleSubmit,
      formState: { errors },
      reset,
   } = useForm({ defaultValues: initialValues });

   const queryClient = useQueryClient();

   const { mutate } = useMutation({
      mutationFn: createExpense,
      onSuccess: (data) => {
         toast.success(data);
         setIsOpen(false);
         queryClient.invalidateQueries({ queryKey: ["expenses", dateKey] });
         reset();
      },
      onError: (error: any) => {
         toast.error(error.message);
      },
   });

   const handleForm = (formData: CreateExpenseForm) => {
      mutate(formData);
   };

   return (
      <>
         <PageHeader
            title={page?.title ?? "Costos fijos"}
            description={page?.description}
            actions={
               <>
                  <MonthYearPicker value={dateKey} onChange={setDateKey} />
                  <button
                     onClick={() => setIsOpen(true)}
                     className="btn btn-primary w-full sm:w-auto"
                  >
                     <PlusIcon className="size-5" />
                     Agregar costo fijo
                  </button>
               </>
            }
         />

         <ExpenseList date={dateKey} />

         <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
            <div>
               <ModalHeader
                  title="Agregar costo fijo"
                  description="Completá los datos para registrar el costo fijo."
                  onClose={() => setIsOpen(false)}
               />

               <form
                  className="space-y-5 mt-5"
                  onSubmit={handleSubmit(handleForm)}
                  noValidate
               >
                  <ExpenseForm register={register} errors={errors} />
               </form>
            </div>
         </ModalComponent>
      </>
   );
}
