import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";

export default function AuthLayout() {
   return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-100 px-4 py-10">
         <img src="/LogoTexto.png" alt="Ecorgánico" className="mb-8 h-12 w-auto" />
         <Outlet />
         <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
      </div>
   );
}
