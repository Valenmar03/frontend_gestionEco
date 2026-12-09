import { Link, useLocation } from "react-router-dom";
import { Page } from "../data";

type HeaderLinksProps = Pick<Page, "title" | "url" | "icon"> & {
   collapsed?: boolean;
   onNavigate?: () => void;
};

export default function HeaderLinks({
   title,
   url,
   icon: Icon,
   collapsed = false,
   onNavigate,
}: HeaderLinksProps) {
   const { pathname } = useLocation();
   const isActive = url === "/" ? pathname === "/" : pathname.startsWith(url);

   return (
      <Link
         to={url}
         onClick={onNavigate}
         aria-current={isActive ? "page" : undefined}
         title={collapsed ? title : undefined}
         className={[
            "flex items-center gap-3 rounded-lg py-2.5 text-[0.95rem] transition-colors duration-150",
            collapsed ? "sm:justify-center sm:px-0 px-3" : "px-3",
            isActive
               ? "bg-white/12 font-semibold text-white"
               : "text-vida-loca-100/80 hover:bg-white/6 hover:text-white",
         ].join(" ")}
      >
         <Icon
            className={`size-5 shrink-0 ${
               isActive ? "text-lima-300" : "text-vida-loca-300/80"
            }`}
         />
         <span className={`whitespace-nowrap ${collapsed ? "sm:sr-only" : ""}`}>
            {title}
         </span>
      </Link>
   );
}
