/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: '#FF8FAB', // Soft pink
                secondary: '#FFC2D1',
                accent: '#FB6F92',
                background: '#FFE5EC',
                text: '#4A4A4A',
            }
        },
    },
    presets: [require("nativewind/preset")],
    plugins: [],
}
