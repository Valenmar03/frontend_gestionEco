import { useState } from "react";
import { pages } from "../data";
import ModalComponent from "../components/ModalComponent";
import { PlusIcon } from "@heroicons/react/20/solid";
import PageHeader from "../components/ui/PageHeader";
import ModalHeader from "../components/ui/ModalHeader";
import ClientForm from "../components/Clients/ClientForm";
import ClientList from "../components/Clients/ClientList";

export default function ClientsView() {
   const page = pages.filter((page) => page.title === "Clientes")[0];
   const [isOpen, setIsOpen] = useState(false);

   return (
      <>
         <PageHeader
            title={page.title}
            description="Datos de contacto y facturación de tus clientes"
            actions={
               <button
                  onClick={() => setIsOpen(true)}
                  className="btn btn-primary w-full sm:w-auto"
               >
                  <PlusIcon className="size-5" />
                  Agregar cliente
               </button>
            }
         />
         <ClientList />
         <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}>
            <ModalHeader
               title="Agregar cliente"
               description="Completá los datos para crear el cliente."
               onClose={() => setIsOpen(false)}
            />
            <ClientForm setIsOpen={setIsOpen}/>
         </ModalComponent>
      </>
   );
}
