/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81"
        }
      },
      backgroundImage: {
        'grid': "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
        'radial': "radial-gradient(circle at 20% 20%, rgba(99,102,241,.35), transparent 40%), radial-gradient(circle at 80% 0%, rgba(56,189,248,.35), transparent 45%), radial-gradient(circle at 20% 80%, rgba(16,185,129,.35), transparent 45%)"
      },
      boxShadow: {
        'top': '0 -4px 6px -1px rgba(0,0,0,0.1), 0 -2px 4px -2px rgba(0,0,0,0.1)',
        'left': '-4px 0 6px -1px rgba(0,0,0,0.1), -2px 0 4px -2px rgba(0,0,0,0.1)',
        'right': '4px 0 6px -1px rgba(0,0,0,0.1), 2px 0 4px -2px rgba(0,0,0,0.1)',
        'square': '4px 4px 20px -1px rgba(0,0,0,0.1), -4px -4px 20px 2px rgba(0,0,0,0.1)',
        'text': '2px 2px 4px rgba(0,0,0,0.3)',

      }
    },
  },
  plugins: [],
}
