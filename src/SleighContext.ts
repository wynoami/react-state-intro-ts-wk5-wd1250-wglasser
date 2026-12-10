import { createContext, useContext } from "react";
import type { Toy } from "./types";

// Everything the rest of the app can read or call from the sleigh.
export type SleighContextValue = {
    loadedToys: Toy[];
    loadToy: (toy: Toy) => void;
    unloadToy: (toyCode: string) => void;
};

export const SleighContext = createContext<SleighContextValue | null>(null);

// A small helper hook so components can write `useSleigh()`
// instead of `useContext(SleighContext)` + a null check every time.
export function useSleigh(): SleighContextValue {
    const context = useContext(SleighContext);
    if (!context) {
        throw new Error("useSleigh must be used inside <SleighProvider>");
    }
    return context;
}