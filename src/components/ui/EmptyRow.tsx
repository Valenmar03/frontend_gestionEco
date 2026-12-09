export default function EmptyRow({ colSpan, children }: { colSpan: number; children: string }) {
   return (
      <tr>
         <td colSpan={colSpan} className="!py-10 text-center !whitespace-normal text-stone-500">
            {children}
         </td>
      </tr>
   );
}
