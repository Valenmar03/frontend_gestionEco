import { useLocation, useNavigate } from "react-router-dom";
import { Client } from "../../types";
import RowActions from "../ui/RowActions";

type ClientCardProps = {
   client: Client;
};
export default function ClientCard({ client }: ClientCardProps) {
   const navigate = useNavigate();
   const location = useLocation();

   return (
      <tr>
         <td className="sticky-col font-medium text-stone-900">{client.name}</td>
         <td className="tabular-nums">
            <a
               href={`tel:${client.phoneNumber}`}
               className="text-stone-700 underline-offset-4 hover:text-vida-loca-800 hover:underline"
            >
               {client.phoneNumber}
            </a>
         </td>
         <td className="text-stone-700">{client.address}</td>
         <td className="text-stone-700">
            {client.city}
            <span className="block text-xs text-stone-500">
               {client.province} · CP {client.cp}
            </span>
         </td>
         <td className="tabular-nums text-stone-700">{client.cuil}</td>
         <td className="text-right">
            <RowActions
               label={client.name}
               onEdit={() => navigate(location.pathname + `?clientId=${client._id}`)}
               onDelete={() =>
                  navigate(location.pathname + `?confirmDelete=${client._id}`)
               }
            />
         </td>
      </tr>
   );
}
