import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors (Inspired by Mentora Logo)
        primary: {
          DEFAULT: '#4DD0E1', // Vibrant light blue/turquoise from logo
          light: '#81D4FA',   // Lighter blue for accents
          lighter: '#E1F5FE', // Very light blue for backgrounds
          dark: '#00ACC1',    // Darker blue for text
          darker: '#006064',  // Darkest blue for emphasis
        },
        // Neutral Colors (Clean & Professional)
        neutral: {
          dark: '#1A1A1A',    // Dark text
          medium: '#666666',  // Secondary text
          light: '#E5E5E5',   // Borders
          offwhite: '#FAFAFA', // Backgrounds
        },
        // Semantic Colors
        success: '#4CAF50',   // Green
        warning: '#FF9800',   // Orange
        error: '#F44336',     // Red
        info: '#2196F3',      // Blue
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'h1': ['36px', { lineHeight: '1.2', fontWeight: '700' }],
        'h2': ['28px', { lineHeight: '1.3', fontWeight: '600' }],
        'h3': ['22px', { lineHeight: '1.3', fontWeight: '600' }],
        'h4': ['18px', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        'small': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        'button': ['16px', { lineHeight: '1.5', fontWeight: '600' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'mentora': '0 4px 6px -1px rgba(77, 208, 225, 0.1), 0 2px 4px -1px rgba(77, 208, 225, 0.06)',
        'mentora-lg': '0 10px 15px -3px rgba(77, 208, 225, 0.1), 0 4px 6px -2px rgba(77, 208, 225, 0.05)',
      },
      backgroundImage: {
        'gradient-mentora': 'linear-gradient(135deg, #E1F5FE 0%, #FFFFFF 50%, #E1F5FE 100%)',
        'gradient-primary': 'linear-gradient(135deg, #4DD0E1 0%, #81D4FA 100%)',
      },
    },
  },
  plugins: [],
};

export default config;