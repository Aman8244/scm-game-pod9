/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#1e3a8a', // Dark Blue
        'brand-secondary': '#3b82f6', // Bright Blue
        'brand-light': '#eff6ff', // Light Blue
        'brand-accent': '#f59e0b', // Amber/Yellow
        'gray-dark': '#1f2937',
        'gray-medium': '#4b5563',
        'gray-light': '#d1d5db',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
