import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */


export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Template Color Palette - Customize these values to match your brand
                primary: '#E6C15A', // Gold Yellow - Main brand color (Buttons, Highlights, Active states)
                secondary: '#5EC6F2', // Cyan - Light accent (CTA, Hover/Focus, Badges)
                dark: '#1F2A30', // Dark Charcoal/Navy - Main background, Hero overlay, Footer
                light: '#F2F2F2', // Off White - Light background
                gray: {
                    ...defaultTheme.colors.gray,
                    DEFAULT: '#D1D5DB', // Light Gray - Sub text
                }
            },
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
                body: ['Playfair Display', 'sans-serif'],
            },
            container: {
                center: true,
                padding: '1rem',
                screens: {
                    sm: '640px',
                    md: '768px',
                    lg: '1024px',
                    xl: '1280px',
                    '2xl': '1400px',
                },
            },
        },
    },
    plugins: [],
}
