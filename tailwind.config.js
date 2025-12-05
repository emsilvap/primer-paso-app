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
                    DEFAULT: '#0EA5E9', // Sky Blue
                    foreground: '#FFFFFF',
                },
                secondary: {
                    DEFAULT: '#F1F5F9', // Slate 100
                    foreground: '#0F172A', // Slate 900
                },
                accent: {
                    DEFAULT: '#34D399', // Emerald 400
                    foreground: '#FFFFFF',
                },
                background: '#FFFFFF',
                foreground: '#0F172A',
                muted: {
                    DEFAULT: '#F8FAFC',
                    foreground: '#64748B',
                },
                card: {
                    DEFAULT: '#FFFFFF',
                    foreground: '#0F172A',
                },
                border: '#E2E8F0',
            },
            borderRadius: {
                lg: '1rem',
                md: '0.75rem',
                sm: '0.5rem',
            },
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
