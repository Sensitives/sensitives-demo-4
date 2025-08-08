/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        darkblue: "#0a1a2f"
      },
      keyframes: {
        pop: {
          "0%": { transform: "scale(0.98)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 }
        }
      },
      animation: {
        pop: "pop 200ms ease-out"
      }
    },
  },
  plugins: [],
}
