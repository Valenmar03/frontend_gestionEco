import LoginForm from "../../components/Auth/LoginForm";

export default function LoginView() {
   return (
      <div className="panel w-full max-w-sm p-6 sm:p-8">
         <h1 className="text-xl font-semibold text-stone-900">Iniciar sesión</h1>
         <p className="mt-1 mb-6 text-[0.95rem] text-stone-500">
            Ingresá a la gestión de Ecorgánico.
         </p>
         <LoginForm />
      </div>
   );
}
