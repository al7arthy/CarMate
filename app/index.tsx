import assets from "@/assets";
import Text from "@/components/Text";
import { GlobalContext, Vehicle } from "@/context/global";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useState } from "react";
import { Image, TouchableOpacity, View } from "react-native";

export default function Page() {
    const [carList, setCarList] = useState<Vehicle[]>([]);

    const db = useSQLiteContext();

    useEffect(() => {
        const fetchCars = async () => {
            const rows: Vehicle[] = await db.getAllAsync("SELECT * FROM cars;");
            setCarList(rows);
        };
        fetchCars();
    }, []);

    let { setSelectedVeh } = React.useContext(GlobalContext);

    return (
        <View className="flex-1 justify-center items-center bg-white">
            <Image source={assets.banners.car} className="w-full h-80 mb-3" resizeMode="contain" />
            <View style={{ width: "90%", alignSelf: "center" }}>
                {carList.map((car, index) => (
                    <TouchableOpacity
                        key={index}
                        className="flex-row items-center bg-gray-100 rounded-xl mb-3 p-3"
                        onPress={async () => {
                            setSelectedVeh(car);
                            router.push("/(root)/home");
                        }}
                    >
                        <Image source={assets.logos[car?.brand as keyof typeof assets.logos]} style={{ width: 56, height: 56, marginRight: 16 }} resizeMode="contain" />
                        <View>
                            <Text className="text-indigo-600 text-base font-cairob">
                                {car?.year} {car?.brand?.charAt(0)?.toUpperCase() + car?.brand?.slice(1)}
                            </Text>
                            <Text className="text-gray-900 text-2xl font-semibold mt-1">{car?.model}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
            <TouchableOpacity className="bg-main px-6 py-3 rounded-xl mt-1" style={{ width: "90%", alignSelf: "center" }} onPress={() => router.push("/add-vehicle")}>
                <Text className="text-white text-lg text-center">إضافة مركبة</Text>
            </TouchableOpacity>
        </View>
    );
}
