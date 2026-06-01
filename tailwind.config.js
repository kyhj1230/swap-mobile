/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Ported from src/styles/globals.css (:root). oklch() values converted to hex.
        background: '#ffffff',
        foreground: '#252525', // oklch(0.145 0 0)
        card: '#ffffff',
        'card-foreground': '#252525',
        popover: '#ffffff',
        'popover-foreground': '#252525',
        primary: '#2563eb',
        'primary-foreground': '#ffffff',
        secondary: '#f1f2f4', // oklch(0.95 ...)
        'secondary-foreground': '#030213',
        muted: '#ececf0',
        'muted-foreground': '#717182',
        accent: '#e9ebef',
        'accent-foreground': '#030213',
        destructive: '#d4183d',
        'destructive-foreground': '#ffffff',
        border: 'rgba(0, 0, 0, 0.1)',
        input: '#f3f3f5',
        'input-background': '#f3f3f5',
        'switch-background': '#cbced4',
        ring: '#b5b5b5',
      },
      borderRadius: {
        // --radius: 0.625rem (10px)
        sm: '6px',
        md: '8px',
        lg: '10px',
        xl: '14px',
        '2xl': '16px',
        '3xl': '24px',
      },
      fontFamily: {
        sans: ['DMSans_400Regular'],
        logo: ['Aclonica_400Regular'],
      },
    },
  },
  plugins: [],
};
