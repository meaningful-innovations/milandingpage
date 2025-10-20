import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        // SARA Design System Colors
        'sara': {
          'bg-dark': '#0a0a0a',
          'bg-light': '#111111',
          'bg-accent': '#1a1a1a',
          'text-primary': '#ffffff',
          'text-secondary': '#a0a0a0',
          'text-muted': '#666666',
          'primary': '#3b82f6',
          'primary-hover': '#2563eb',
          'success': '#10b981',
          'warning': '#f59e0b',
          'error': '#ef4444',
          'purple': '#8b5cf6',
        },
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
        'gradient-button': 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        'gradient-card': 'linear-gradient(135deg, #111111 0%, #1a1a1a 100%)',
        'gradient-radial': 'radial-gradient(circle, #16a34a 0%, #0f172a 50%, #0f172a 100%)',
      },
      animation: {
        blob: "blob 7s infinite",
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'stagger': 'stagger 0.1s ease-out',
      },
      keyframes: {
        blob: {
          "0%": {
            transform: "translate(0px, 0px) scale(1)",
          },
          "33%": {
            transform: "translate(30px, -50px) scale(1.1)",
          },
          "66%": {
            transform: "translate(-20px, 20px) scale(0.9)",
          },
          "100%": {
            transform: "translate(0px, 0px) scale(1)",
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        stagger: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      boxShadow: {
        'sara': '0 10px 25px -5px rgba(59, 130, 246, 0.1), 0 10px 10px -5px rgba(59, 130, 246, 0.04)',
        'sara-lg': '0 25px 50px -12px rgba(59, 130, 246, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config; 