import { useState, useRef, useEffect, createContext, useContext, cloneElement, isValidElement } from "react";
import type { ReactNode, ReactElement } from "react";

const DropdownContext = createContext<{
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
} | null>(null);

function useDropdownContext() {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error("Dropdown.Trigger or Dropdown.Content must be used inside Dropdown");
  return ctx;
}

function DropdownWrapper({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <DropdownContext.Provider value={{ open, setOpen, dropdownRef }}>
      <div className="relative" ref={dropdownRef}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

function Trigger({ children }: { children: ReactElement<{ onClick: () => void }> }) {
  const { setOpen, open } = useDropdownContext();

  if (!isValidElement(children)) return null;

  return cloneElement(children, {
    onClick: () => setOpen(!open),
  });
}

function Content({ children }: { children: ReactNode }) {
  const { open } = useDropdownContext();

  if (!open) return null;

  return (
    <div className="absolute right-0 mt-2 w-48 rounded-md bg-card text-card-foreground flex flex-col gap-6 border py-2 shadow-sm z-50">
      <div className="py-1">{children}</div>
    </div>
  );
}

export const Dropdown = Object.assign(DropdownWrapper, {
  Trigger,
  Content,
});
