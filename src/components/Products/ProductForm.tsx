import { FieldErrors, UseFormRegister } from "react-hook-form";
import { CreateProductForm } from "../../types";
import ProductFormFields from "./ProductFormFields";

type ProductFormProps = {
   errors: FieldErrors<CreateProductForm>;
   register: UseFormRegister<CreateProductForm>;
};

export default function ProductForm({ errors, register }: ProductFormProps) {
   return (
      <div className="space-y-5">
         <ProductFormFields errors={errors} register={register} />
         <input
            type="submit"
            value="Crear Producto"
            className="btn btn-primary w-full"
         />
      </div>
   );
}
