const flowbite = require("flowbite-react/tailwind");

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "./node_modules/flowbite/**/*.js",
    "./node_modules/flowbite-react/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#007b83",
          secondary: "#ffc107",
          accent: "#ff6b6b",
          bg: "#f6f9fc",
        },
      },
      fontFamily: {
        heading: ["Rubik", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [flowbite.plugin()],
};
