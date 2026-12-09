import { useState } from "react";
import FinancialSummary from "../components/FinancialSummary/FinancialSummary";
import { pages } from "../data";
import PageHeader from "../components/ui/PageHeader";
import MonthYearPicker from "../components/MonthYearPicker";

export default function FinancesView() {
   const page = pages.find((p) => p.title === "Resumen financiero");
   const now = new Date();
   const [dateKey, setDateKey] = useState(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
   );

   return (
      <div>
         <PageHeader
            title={page?.title ?? "Resumen financiero"}
            description={page?.description}
            actions={<MonthYearPicker value={dateKey} onChange={setDateKey} />}
         />

         <FinancialSummary date={dateKey} />
      </div>
   );
}
