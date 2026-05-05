import { GlobalContext } from "@/context/global";
import React, { useContext } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

const extractFont = (cls: string): [string | null, string] => ((m = cls.match(/font-([^\s]+)/)) => [m?.[1] ?? null, m ? cls.replace(m[0], "").trim().replace(/\s+/g, " ") : cls])();

const Input = ({ label = "", className = "", classNameT = "", placeholderTextColor = "#9ca3af", ...props }: TextInputProps & { label?: string; className?: string; classNameT?: string; placeholderTextColor?: string }) => {
    const [font, rest] = extractFont(classNameT);

    const fontStyle = useContext(GlobalContext) ? { fontFamily: font ?? "cairo" } : {};

    return (
        <View className="flex-1">
            {label !== "" && (
                <Text style={fontStyle} className={"text-gray-700 text-right mb-2 text-base" + rest}>
                    {label}
                </Text>
            )}
            <TextInput {...props} className={"bg-white rounded-lg border border-gray-200 px-4 h-12 text-center " + className} placeholderTextColor={placeholderTextColor} />
        </View>
    );
};

export default Input;
