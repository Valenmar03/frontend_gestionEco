import { Outlet, Navigate, useNavigate, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import HeaderLinks from "../components/HeaderLinks";
import { Page, pages } from "../data";
import {
   ArrowRightStartOnRectangleIcon,
   Bars3Icon,
   HomeIcon,
} from "@heroicons/react/20/solid";
import { useAuth } from "../hooks/useAuth";
import Spinner from "../components/Spinner";
import { useEffect, useState } from "react";

export default function Layout() {
   const navigate = useNavigate();
   const { data: user, isError, isLoading } = useAuth();

   const [isMobileOpen, setIsMobileOpen] = useState(false);
   const [isCollapsed, setIsCollapsed] = useState(false);
   const [isMobile, setIsMobile] = useState(false);

   useEffect(() => {
      const handleResize = () => {
         const mobile = window.innerWidth < 640;
         setIsMobile(mobile);
         if (!mobile) setIsMobileOpen(false); // cerrar drawer al pasar a desktop
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
   }, []);

   const logOut = () => {
      localStorage.removeItem("AUTH_TOKEN");
      navigate("/auth/login");
   };

   const homePage: Page = {
      title: "Inicio",
      url: "/",
      description: "Página principal",
      icon: HomeIcon,
      textColor: "text-slate-600",
      borderColor: "border-slate-600",
      bgFocusColor: "bg-slate-400",
      bgColor: "bg-slate-200",
      hoverColor: "hover:bg-slate-300",
      headerTextColor: "text-slate-800",
   };

   if (isError) return <Navigate to="/auth/login" />;
   if (isLoading)
      return (
         <div className="flex items-center justify-center h-screen w-full">
            <Spinner />
         </div>
      );

   const toggleMenu = () => {
      if (isMobile) {
         setIsMobileOpen((v) => !v);
         setIsCollapsed(false);
      } else {
         setIsCollapsed((v) => !v);
      }
   };

   return (
      <>
         <header className="fixed top-0 z-50 h-16 w-full border-b border-stone-200 bg-white/95 backdrop-blur-sm">
            <div className="flex h-full items-center justify-between px-3 sm:px-5">
               <div className="flex items-center gap-2 sm:gap-4">
                  <button
                     type="button"
                     className="icon-btn size-10 text-stone-700"
                     onClick={toggleMenu}
                     aria-label={
                        isMobile
                           ? isMobileOpen
                              ? "Cerrar menú"
                              : "Abrir menú"
                           : isCollapsed
                           ? "Expandir menú"
                           : "Contraer menú"
                     }
                     aria-expanded={isMobile ? isMobileOpen : !isCollapsed}
                  >
                     <Bars3Icon className="size-6" />
                  </button>
                  <Link to="/" className="flex items-center rounded-md">
                     <img
                        src="/Logo.png"
                        alt="Ecorgánico"
                        className="h-9 w-auto sm:hidden"
                     />
                     <img
                        src="/LogoTexto.png"
                        alt="Ecorgánico"
                        className="hidden h-10 w-auto sm:block"
                     />
                  </Link>
               </div>

               <div className="flex items-center gap-3">
                  {user?.userName && (
                     <span className="hidden text-sm text-stone-500 sm:inline">
                        Hola, <span className="font-medium text-stone-800">{user.userName}</span>
                     </span>
                  )}
                  <button
                     type="button"
                     onClick={logOut}
                     className="btn btn-secondary px-3 py-2 text-sm"
                  >
                     <ArrowRightStartOnRectangleIcon className="size-4" />
                     <span className="hidden sm:inline">Cerrar sesión</span>
                     <span className="sm:hidden">Salir</span>
                  </button>
               </div>
            </div>
         </header>

         {isMobileOpen && (
            <div
               className="fixed inset-0 z-30 bg-stone-950/40 sm:hidden"
               onClick={() => setIsMobileOpen(false)}
            />
         )}

         <aside
            className={[
               "fixed top-16 bottom-0 left-0 z-40 w-64",
               "bg-vida-loca-900 overflow-x-hidden overflow-y-auto",
               "transition-[transform,width] duration-300 ease-out",
               isMobileOpen ? "translate-x-0" : "-translate-x-full",
               "sm:translate-x-0",
               isCollapsed ? "sm:w-[4.25rem]" : "sm:w-64",
            ].join(" ")}
            aria-label="Navegación principal"
         >
            <nav className="flex flex-col gap-1 p-3">
               <HeaderLinks
                  title={homePage.title}
                  url={homePage.url}
                  icon={homePage.icon}
                  collapsed={isCollapsed}
                  onNavigate={() => setIsMobileOpen(false)}
               />
               {pages.map(({ title, url, icon }) => (
                  <HeaderLinks
                     key={title}
                     title={title}
                     url={url}
                     icon={icon}
                     collapsed={isCollapsed}
                     onNavigate={() => setIsMobileOpen(false)}
                  />
               ))}
            </nav>
         </aside>

         <div
            className={[
               "flex min-h-screen min-w-0 flex-col pt-16 transition-[margin] duration-300 ease-out",
               isCollapsed ? "sm:ml-[4.25rem]" : "sm:ml-64",
            ].join(" ")}
         >
            <main className="mx-auto w-full max-w-7xl min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
               <Outlet />
            </main>
            <footer className="mx-auto w-full max-w-7xl px-4 pb-6 text-xs text-stone-400 sm:px-6 lg:px-8">
               © {new Date().getFullYear()} Valentín Martinez
            </footer>
         </div>

         <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
      </>
   );
}
