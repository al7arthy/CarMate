/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        fontFamily: {
            sans: ["cairo"],
        },
        extend: {
            fontFamily: {
                cairobl: ["cairobl"],
                cairoeb: ["cairoeb"],
                cairob: ["cairob"],
                cairol: ["cairol"],
                cairoel: ["cairoel"],
                cairom: ["cairom"],
                cairo: ["cairo"],
                cairosb: ["cairosb"],
            },
            colors: {
                main: "#6C63FF",
                dark1: "#263238",
                dark2: "#F0F0F0",
            },
        },
    },
    future: {
        hoverOnlyWhenSupported: true,
    },
    plugins: [],
};