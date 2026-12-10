import { useState, type ReactNode } from "react";
import { SleighContext } from "./SleighContext";
import type { Toy } from "./types";

// The provider owns the "enrolled courses" state — here, the toys on the sleigh.
export default function SleighProvider({ children }: { children: ReactNode }) {
  const [loadedToys, setLoadedToys] = useState<Toy[]>([]);

  function loadToy(toy: Toy) {
    setLoadedToys((current) =>
      // Bonus: never load the same toy twice.
      current.some((t) => t.toyCode === toy.toyCode)
        ? current
        : [...current, toy],
    );
  }

  function unloadToy(toyCode: string) {
    setLoadedToys((current) => current.filter((t) => t.toyCode !== toyCode));
  }

  return (
    <SleighContext.Provider value={{ loadedToys, loadToy, unloadToy }}>
      {children}
    </SleighContext.Provider>
  );
}
