import { useQuery } from "@tanstack/react-query";
import { getClients } from "../../api/clientAPI";
import { useEffect, useMemo, useState } from "react";
import { Client } from "../../types";
import { useLocation, useNavigate } from "react-router-dom";
import { TableSkeleton } from "../ui/Skeleton";
import ClientCard from "./ClientCard";
import ModalComponent from "../ModalComponent";
import SearchInput from "../ui/SearchInput";
import ModalHeader from "../ui/ModalHeader";
import EmptyRow from "../ui/EmptyRow";
import UpdateClientForm from "./UpdateClientForm";
import DeleteClientModal from "./DeleteClientModal";

export default function ClientList() {
   const [isOpen, setIsOpen] = useState(false);
   const [client, setClient] = useState<Client>();
   const [search, setSearch] = useState("");

   const navigate = useNavigate();
   const location = useLocation();

   const { data, isError, isLoading } = useQuery({
      queryKey: ["clients"],
      queryFn: getClients,
   });

   const queryParams = new URLSearchParams(location.search);
   const clientId = queryParams.get("clientId");
   const confirmDelete = queryParams.get("confirmDelete");
   useEffect(() => {
      if (clientId || confirmDelete) {
         setIsOpen(true);
         if (clientId) {
            setClient(data?.find((client) => client._id === clientId));
         }
         if (confirmDelete) {
            setClient(data?.find((client) => client._id === confirmDelete));
         }
      }
   }, [clientId, confirmDelete]);
   useEffect(() => {
      if (!isOpen) {
         navigate("", { replace: true });
      }
   }, [isOpen]);

   const filteredClients = useMemo(
      () =>
         (data ?? []).filter((client) =>
            `${client.name}`.toLowerCase().includes(search.toLowerCase())
         ),
      [data, search]
   );

   if (isLoading)
      return (
         <TableSkeleton
            label="Cargando clientes…"
            summaryWidth="w-24"
            columns={[
               { label: "Cliente", kind: "strong", sticky: true },
               { label: "Teléfono" },
               { label: "Dirección" },
               { label: "Localidad" },
               { label: "CUIL" },
               { label: "", kind: "actions" },
            ]}
         />
      );
   if (isError)
      return <p className="panel p-6 text-red-600">Error al cargar los clientes</p>;
   return (
      <>
         <div className="panel overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-stone-200 p-4 sm:flex-row sm:items-center sm:justify-between">
               <p className="text-sm text-stone-500">{filteredClients.length} clientes</p>
               <SearchInput
                  value={search}
                  onChange={setSearch}
                  placeholder="Buscar por nombre"
               />
            </div>
            <div className="w-full overflow-x-auto">
               <table className="data-table">
                  <thead>
                     <tr>
                        <th className="sticky-col">Cliente</th>
                        <th>Teléfono</th>
                        <th>Dirección</th>
                        <th>Localidad</th>
                        <th>CUIL</th>
                        <th className="text-right">
                           <span className="sr-only">Acciones</span>
                        </th>
                     </tr>
                  </thead>
                  <tbody>
                     {filteredClients.length ? (
                        filteredClients.map((client) => (
                           <ClientCard key={client._id} client={client} />
                        ))
                     ) : (
                        <EmptyRow colSpan={6}>
                           No hay clientes que coincidan con la búsqueda
                        </EmptyRow>
                     )}
                  </tbody>
               </table>
            </div>
         </div>
         <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
            {clientId && client && (
               <>
                  <ModalHeader
                     title="Editar cliente"
                     description={
                        <>
                           Estás editando a{" "}
                           <span className="font-medium text-stone-800">{client.name}</span>.
                        </>
                     }
                     onClose={() => setIsOpen(false)}
                  />
                  <UpdateClientForm client={client} setIsOpen={setIsOpen} />
               </>
            )}
            {confirmDelete && client && (
               <DeleteClientModal client={client} setIsOpen={setIsOpen} />
            )}
         </ModalComponent>
      </>
   );
}
