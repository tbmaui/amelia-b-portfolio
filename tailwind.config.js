/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#08030f', // Specific Dark Black (requested)
                    light: '#44403c',
                },
                accent: {
                    DEFAULT: '#d4a017', // Darker Gold (requested)
                    hover: '#b58912',   // Even darker for hover
                    light: '#fdf3d3',   // Light tint
                },
                surface: '#e7e5e4',   // stone-200 (Darker Stone for contrast)
            },
            fontFamily: {
                sans: ['Lato', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
                script: ['"Pinyon Script"', 'cursive'], // New handwriting font
            },
        },
    },
    plugins: [],
}
