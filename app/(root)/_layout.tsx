import { FontAwesome5 } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
    
    return (
        <Tabs
            screenOptions={{
            tabBarActiveTintColor: "#6C63FF",
            tabBarInactiveTintColor: "#9ca3af",
            headerShown: false,
            tabBarLabelStyle: {
                fontFamily: "cairoeb",
                fontSize: 12,
            },
            }}
        >
            <Tabs.Screen
            name="settings"
            options={{
                title: "الاعدادات",
                tabBarIcon: ({ color }) => <FontAwesome5 name="cog" size={24} color={color} />,
            }}
            />
            <Tabs.Screen
            name="services"
            options={{
                title: "الخدمات",
                tabBarIcon: ({ color }) => <FontAwesome5 name="wrench" size={24} color={color} />,
            }}
            />
            <Tabs.Screen
            name="home"
            options={{
                title: "الرئيسية",
                tabBarIcon: ({ color }) => <FontAwesome5 name="home" size={24} color={color} />,
            }}
            />
        </Tabs>
    );
}
