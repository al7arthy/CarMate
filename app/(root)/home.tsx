import Text from "@/components/Text";
import { GlobalContext } from "@/context/global";
import { EvilIcons } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacity, View } from "react-native";

const home = () => {
    let { selectedVeh } = React.useContext(GlobalContext);

    return (
        <View className="flex-1 bg-white px-8 pt-12">
            <View className="flex-row w-full justify-between items-center mb-6">
                <Text className="font-cairob text-3xl">الصفحة الرئيسية</Text>
                <View className="flex-row gap-4">
                    {/* <TouchableOpacity><EvilIcons name="bars" size={24} /></TouchableOpacity> */}
                    <TouchableOpacity>
                        <EvilIcons name="refresh" size={40} />
                    </TouchableOpacity>
                </View>
            </View>
            <Text>{selectedVeh?.brand}</Text>
        </View>
    );
};

export default home;
