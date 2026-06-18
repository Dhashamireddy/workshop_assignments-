/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mango: "#ffb703",
        coral: "#ff6b6b",
        aqua: "#2ec4b6",
        ink: "#17324d",
        cloud: "#f7fbff"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        kidrove: "0 18px 50px rgba(23, 50, 77, 0.14)"
      }
    }
  },
  plugins: []
};
