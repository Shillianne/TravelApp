/** @type {import('tailwindcss').Config} */
export default {
  content: [
	  "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
		fontFamily: {
			tregular: ['"Times New Roman Regular"'],
			titalic: ["TimesNewRoman-italic"],
			tbold: ["TimesNewRoman-bold"],
			titalic-bold: ["TimesNewRoman-bold-italic"]
		}
	},
  },
  plugins: [],
}

