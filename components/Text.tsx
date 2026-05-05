import { GlobalContext } from "@/context/global";
import React, { useContext } from "react";
import { Text as RNText, TextProps } from "react-native";

const extractFont = (cls: string): [string | null, string] => ((m = cls.match(/font-([^\s]+)/)) => [m?.[1] ?? null, m ? cls.replace(m[0], "").trim().replace(/\s+/g, " ") : cls])();

export default function Text({ style, className = "", ...props }: TextProps & { className?: string }) {
    const [font, rest] = extractFont(className);

    const { fontsLoaded } = useContext(GlobalContext);
    const fontStyle = fontsLoaded ? { fontFamily: font ?? "cairo" } : {};

    return <RNText className={rest} style={[fontStyle, style] as any} {...props} />;
}