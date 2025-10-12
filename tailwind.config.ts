import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4DC3C8', // Aqua blue
          light: '#7DD3D7',
          lighter: '#A8E2E5',
          dark: '#3BA3A8',
          darker: '#2A8388',
        },
        secondary: {
          DEFAULT: '#6A7FDB', // Soft blue-violet
          light: '#8B9DE2',
          lighter: '#ACBDE9',
          dark: '#5A6BC8',
          darker: '#4A5BB8',
        },
        background: {
          DEFAULT: '#F9FAFB', // Off-white
          secondary: '#F3F4F6',
          tertiary: '#E5E7EB',
        },
        text: {
          primary: '#1F2937', // Dark gray
          secondary: '#6B7280', // Muted gray
          tertiary: '#9CA3AF',
          inverse: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#A7F3D0', // Light mint green
          light: '#BBF7DC',
          dark: '#86EFAC',
        },
        neutral: {
          offwhite: '#F9FAFB',
          light: '#F3F4F6',
          medium: '#E5E7EB',
          dark: '#D1D5DB',
          darker: '#9CA3AF',
        },
        success: {
          DEFAULT: '#10B981',
          light: '#34D399',
          dark: '#059669',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          dark: '#D97706',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#F87171',
          dark: '#DC2626',
        },
        info: {
          DEFAULT: '#3B82F6',
          light: '#60A5FA',
          dark: '#2563EB',
        },
      },
      boxShadow: {
        'mentora': '0 4px 6px -1px rgba(77, 195, 200, 0.1), 0 2px 4px -1px rgba(77, 195, 200, 0.06)',
        'mentora-lg': '0 10px 15px -3px rgba(77, 195, 200, 0.1), 0 4px 6px -2px rgba(77, 195, 200, 0.05)',
        'mentora-xl': '0 20px 25px -5px rgba(77, 195, 200, 0.1), 0 10px 10px -5px rgba(77, 195, 200, 0.04)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, #4DC3C8 0%, #6A7FDB 100%)',
        'gradient-soft': 'linear-gradient(135deg, #F9FAFB 0%, #F3F4F6 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config