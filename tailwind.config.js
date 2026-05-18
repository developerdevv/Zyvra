/** @type {import('tailwindcss').Config} */
// Tailwind CSS configuration
// content: tells Tailwind which files to scan so unused styles are removed
// extend: adds our custom fonts to Tailwind's utility classes
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Use these with: font-poppins or font-nunito
        poppins: ['Poppins', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
