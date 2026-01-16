/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3B82F6", // blue-500
          light: "#60A5FA", // blue-400
          dark: "#2563EB", // blue-600
        },
        background: {
          DEFAULT: "#FFFFFF", // white
          light: "#F8FAFC", // slate-50
          lighter: "#F1F5F9", // slate-100
        },
        surface: {
          DEFAULT: "#F1F5F9", // slate-100
          light: "#E2E8F0", // slate-200
        },
        text: {
          primary: "#1E293B", // slate-800
          secondary: "#64748B", // slate-500
          tertiary: "#94A3B8", // slate-400
        },
        accent: {
          DEFAULT: "#3B82F6", // blue-500
          red: "#EF4444", // red-500
          yellow: "#F59E0B", // amber-500
        },
      },
    },
  },
  plugins: [],
};
