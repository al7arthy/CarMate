"use client";

import { createContext, ReactNode, useState } from "react";

export interface Vehicle {
    id: number;
    brand: string;
    model: string;
    year: number;
    mileage: number;
    fuel_type: number;
    fuel_capacity: number;
    oil1: number;
    oil2: number;
    drive_type: string;
}

interface GlobalContextType {
    selectedVeh: Vehicle | null;
    setSelectedVeh: (veh: Vehicle | null) => void;
    fontsLoaded: boolean;
    setFontsLoaded: (loaded: boolean) => void;
}

export const GlobalContext = createContext<GlobalContextType>({
    selectedVeh: null,
    setSelectedVeh: () => {},
    fontsLoaded: false,
    setFontsLoaded: () => {},
});

interface ProviderProps {
    children: ReactNode;
}

export const GlobalProvider = ({ children }: ProviderProps) => {
    const [selectedVeh, setSelectedVeh] = useState<Vehicle | null>(null);
    const [fontsLoaded, setFontsLoaded] = useState(false);

    return <GlobalContext.Provider value={{ selectedVeh, setSelectedVeh, fontsLoaded, setFontsLoaded }}>{children}</GlobalContext.Provider>;
};
