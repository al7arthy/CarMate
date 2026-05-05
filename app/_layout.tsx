"use client";

import { GlobalContext, GlobalProvider } from "@/context/global";
import { useFonts } from "expo-font";
import { Slot, SplashScreen } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import React, { useContext, useEffect } from "react";
import "./global.css";

SplashScreen.preventAutoHideAsync();

const LayoutContent = () => {
    const { setFontsLoaded } = useContext(GlobalContext);

    const [fontsLoadedLocal, error] = useFonts({
        cairobl: require("../assets/fonts/Cairo-Black.ttf"),
        cairoeb: require("../assets/fonts/Cairo-ExtraBold.ttf"),
        cairob: require("../assets/fonts/Cairo-Bold.ttf"),
        cairosb: require("../assets/fonts/Cairo-SemiBold.ttf"),
        cairom: require("../assets/fonts/Cairo-Medium.ttf"),
        cairo: require("../assets/fonts/Cairo-Regular.ttf"),
        cairol: require("../assets/fonts/Cairo-Light.ttf"),
        cairoel: require("../assets/fonts/Cairo-ExtraLight.ttf"),
    });

    useEffect(() => {
        if (error) throw error;
        if (fontsLoadedLocal) {
            setFontsLoaded(true);
            SplashScreen.hideAsync();
        }
    }, [fontsLoadedLocal, error, setFontsLoaded]);

    if (!fontsLoadedLocal && !error) return null;

    return (
        <SQLiteProvider
            databaseName="carMate.db"
            onInit={async (db) => {
                await db.execAsync(`CREATE TABLE IF NOT EXISTS cars (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    brand TEXT NOT NULL,
                    model TEXT NOT NULL,
                    year INTEGER NOT NULL DEFAULT 2000,
                    mileage INTEGER NOT NULL DEFAULT 0,
                    fuel_type INTEGER NOT NULL DEFAULT 91,
                    fuel_capacity INTEGER NOT NULL,
                    oil1 INTEGER NOT NULL,
                    oil2 INTEGER NOT NULL,
                    drive_type TEXT NOT NULL DEFAULT 'FWD'
                );`);
                await db.execAsync(`CREATE TABLE IF NOT EXISTS history (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    car_id INTEGER NOT NULL,
                    service_id INTEGER NOT NULL,
                    options JSON,
                    notes TEXT,
                    mileage INTEGER NOT NULL,
                    date timestamp DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE
                );`);
            }}
        >
            <Slot />
        </SQLiteProvider>
    );
};

const Layout = () => {
    return (
        <GlobalProvider>
            <LayoutContent />
        </GlobalProvider>
    );
};

export default Layout;
