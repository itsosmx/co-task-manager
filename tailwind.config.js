/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        grey6: 'rgb(21, 21, 24)',
        grey5: 'rgb(40, 40, 40)',
        grey4: 'rgb(51, 51, 51)',
        grey3: 'rgb(70, 70, 70)',
        grey2: 'rgb(99, 99, 99)',
        grey: 'rgb(158, 158, 158)',
        background: 'rgb(0, 0, 0)',
        foreground: 'rgb(255, 255, 255)',
        root: 'rgb(0, 0, 0)',
        card: 'rgb(40, 40, 40)',
        destructive: 'rgb(254, 67, 54)',
        primary: 'rgb(3, 133, 255)',
        "primary-foreground": 'rgb(255, 255, 255)',
        secondary: 'rgb(100, 211, 254)',
        "secondary-foreground": 'rgb(0, 0, 0)',
        "card-foreground": 'rgb(255, 255, 255)',
      }
    },
  },
  plugins: [],
}