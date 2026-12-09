import { useForm } from "react-hook-form";
import { UserLoginForm } from "../../types";
import { useMutation } from "@tanstack/react-query";
import { authenticateUser } from "../../api/authAPI";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
   const initialValues: UserLoginForm = {
      userName: "",
      password: "",
   };

   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm({ defaultValues: initialValues });

   const navigate = useNavigate();

   const { mutate } = useMutation({
      mutationFn: authenticateUser,
      onSuccess: (data) => {
         toast.success(data.message);
         navigate("/");
      },
      onError: (error) => {
         toast.error(error.message);
      },
   });
   const handleForm = (formData: UserLoginForm) => mutate(formData);

   

   return (
      <form className="space-y-4" onSubmit={handleSubmit(handleForm)}>
         <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="field-label">
               Nombre de usuario
            </label>
            <div>
               <input
                  type="text"
                  id="name"
                  className={`field
                     ${errors.userName ? "field-error" : ""}`}
                  autoComplete="username"
                  {...register("userName", {
                     required: "Ingrese su nombre de usuario",
                  })}
               />
               {errors.userName && (
                  <p className="field-error-text">
                     {errors.userName.message}
                  </p>
               )}
            </div>
         </div>
         <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="field-label">
               Contraseña
            </label>
            <div>
               <input
                  type="password"
                  id="password"
                  className={`field
                     ${errors.password ? "field-error" : ""}`}
                  autoComplete="current-password"
                  {...register("password", {
                     required: "Ingrese su contraseña",
                  })}
               />
               {errors.password && (
                  <p className="field-error-text">
                     {errors.password.message}
                  </p>
               )}
            </div>
         </div>
         <div className="pt-2">
            <input
               type="submit"
               value="Ingresar"
               className="btn btn-primary w-full"
            />
         </div>
      </form>
   );
}
