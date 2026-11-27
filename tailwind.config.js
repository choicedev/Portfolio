/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#07090d', 900: '#0b0f15', 850: '#10151d', 800: '#151b25', 700: '#1f2733', 600: '#2b3542' },
        // Verde Android (#3DDC84) como cor de destaque
        accent: { 300: '#86efb4', 400: '#3ddc84', 500: '#22c56e', 600: '#16a35a' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
