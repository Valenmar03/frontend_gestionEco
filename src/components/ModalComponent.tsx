// components/ModalComponent.tsx
import { ReactNode, useEffect } from "react";

type Props = {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  children: ReactNode;
};

export default function ModalComponent({ isOpen, setIsOpen, children }: Props) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-stone-950/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={() => setIsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-[0_24px_48px_-12px_rgb(28_25_23/0.25)] sm:max-w-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
