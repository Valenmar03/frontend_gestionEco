import { FieldErrors, UseFormRegister } from "react-hook-form";
import { CreateExpenseForm } from "../../types";
import ExpenseFormFields from "./ExpenseFormFields";

type ExpenseFormProps = {
   errors: FieldErrors<CreateExpenseForm>;
   register: UseFormRegister<CreateExpenseForm>;
};


export default function ExpenseForm({ errors, register }: ExpenseFormProps) {
  return (
        <div className="space-y-5">
           <ExpenseFormFields errors={errors} register={register} />
           <input
              type="submit"
              value="Añadir costo fijo"
              className="btn btn-primary w-full"
           />
        </div>
     );
}
