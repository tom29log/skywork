/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'sm': '640px',   
      'md': '768px',   
      'lg': '1024px',  
      'xl': '1280px',  
      '2xl': '1536px', 
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E3A8A', 
          light: '#3B82F6',
          dark: '#1E40AF',
        },
        secondary: {
          DEFAULT: '#4B5563', 
          light: '#9CA3AF',
          dark: '#1F2937',
        },
        background: {
          DEFAULT: '#FFFFFF',
          muted: '#F9FAFB', 
        },
        text: {
          main: '#111827', 
          muted: '#4B5563', 
        },
        accent: {
          blue: '#2563EB',
          green: '#10B981',
          orange: '#F59E0B',
        }
      },
      fontFamily: {
        sans: ['Pretendard', 'Noto Sans KR', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
