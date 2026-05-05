import Input from "@/components/Input";
import Text from "@/components/Text";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import React, { useState } from "react";
import { KeyboardAvoidingView, ScrollView, TouchableOpacity, View } from "react-native";

export default function AddVehicle() {
    const [carBrand, setCarBrand] = useState<string>("mercury");
    const [carModel, setCarModel] = useState<string>("Grand Marquis");
    const [carYear, setCarYear] = useState<string>("2001");
    const [carMilage, setCarMilage] = useState<string>("50000");
    const [fuelType, setFuelType] = useState<string>("91");
    const [fuelCapacity, setFuelCapacity] = useState<string>("72");
    const [oilFirst, setOilFirst] = useState<string>("5");
    const [oilSecond, setOilSecond] = useState<string>("20");
    const [driveType, setDriveType] = useState<string>("rwd");

    const db = useSQLiteContext();

    const confirm = async () => {
        try {
            const validations = [
                { v: carBrand, m: "الرجاء اختيار الشركة المصنعة" },
                { v: carModel, m: "الرجاء إدخال نوع السيارة" },
                { v: carYear, m: "الرجاء إدخال الموديل" },
                { v: carMilage, m: "الرجاء إدخال الممشى" },
                { v: fuelType, m: "الرجاء اختيار نوع الوقود" },
                { v: fuelCapacity, m: "الرجاء إدخال سعة الخزان" },
                { v: oilFirst, m: "الرجاء إدخال نوع زيت المحرك" },
                { v: oilSecond, m: "الرجاء إدخال نوع زيت المحرك" },
                { v: driveType, m: "الرجاء اختيار نوع الدفع" },
            ];

            for (const { v, m } of validations) {
                if (!v.trim()) {
                    alert(m);
                    return;
                }
            }
            
            await db.runAsync(
                'INSERT INTO cars (brand, model, year, mileage, fuel_type, fuel_capacity, oil1, oil2, drive_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [carBrand, carModel, carYear, carMilage, fuelType, fuelCapacity, oilFirst, oilSecond, driveType]
            )

            const rows = await db.getAllAsync("SELECT * FROM cars;");
            console.log(rows);

            alert("تم اضافة السيارة");
            router.replace("/")
        } catch (error) {
            console.error(error);
            alert("حدث خطأ أثناء إضافة السيارة");
        }
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "#f9fafb" }} behavior="height" keyboardVerticalOffset={0}>
            <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <Text style={{ fontSize: 24, marginBottom: 20 }}>إضافة سيارة جديدة</Text>
                {/* الشركة المصنعة */}
                <Text className="text-gray-700 text-right mb-2 text-base">الشركة المصنعة</Text>
                <View className="bg-white rounded-lg border border-gray-200">
                    <Picker selectedValue={carBrand} onValueChange={setCarBrand} style={{ height: 50 }}>
                        <Picker.Item label="Mercury" value="mercury" />
                        <Picker.Item label="Greatwall" value="greatwall" />
                        <Picker.Item label="Hyundai" value="hyundai" />
                        <Picker.Item label="Toyota" value="toyota" />
                        <Picker.Item label="Ford" value="ford" />
                    </Picker>
                </View>
                {/* نوع السيارة */}
                <Input label="نوع السيارة" placeholder="مثال: Camry" value={carModel} onChangeText={setCarModel} />
                {/* الموديل */}
                <Input label="الموديل" placeholder="2020" keyboardType="numeric" value={carYear} onChangeText={setCarYear} />
                {/* الممشى */}
                <Input label="الممشى" placeholder="120000" keyboardType="numeric" value={carMilage} onChangeText={setCarMilage} />
                {/* نوع الوقود */}
                <Text className="text-gray-700 text-right mb-2 text-base">نوع الوقود</Text>
                <View className="bg-white rounded-lg border border-gray-200">
                    <Picker selectedValue={fuelType} onValueChange={setFuelType} style={{ height: 50 }}>
                        <Picker.Item label="91" value="91" />
                        <Picker.Item label="95" value="95" />
                    </Picker>
                </View>
                {/* سعة الخزان */}
                <Input label="سعة الخزان" placeholder="60" keyboardType="numeric" value={fuelCapacity} onChangeText={setFuelCapacity} />
                {/* نوع زيت المحرك */}
                <Text className="text-gray-700 text-right mb-2 text-base">الشركة المصنعة</Text>
                <View style={{ flexDirection: "row" }}>
                    <Input placeholder="5" keyboardType="numeric" value={oilFirst} onChangeText={setOilFirst} />
                    <Text>W</Text>
                    <Input placeholder="20" keyboardType="numeric" value={oilSecond} onChangeText={setOilSecond} />
                </View>
                {/* نوع الدفع */}
                <Text className="text-gray-700 text-right mb-2 text-base">الشركة المصنعة</Text>
                <View className="bg-white rounded-lg border border-gray-200">
                    <Picker selectedValue={driveType} onValueChange={setDriveType} style={{ height: 50 }}>
                        <Picker.Item label="دفع امامي" value="fwd" />
                        <Picker.Item label="دفع خلفي" value="rwd" />
                        <Picker.Item label="دفع رباعي" value="awd" />
                    </Picker>
                </View>
                {/* إضافة السيارة */}
                <TouchableOpacity className="bg-indigo-600 rounded-lg h-14 justify-center items-center mt-6 mb-4" onPress={confirm} activeOpacity={0.8}>
                    <Text className="text-white text-lg">إضافة السيارة</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
