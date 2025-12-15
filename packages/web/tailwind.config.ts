
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class', // Enable dark mode based on the presence of 'dark' class
  theme: {
    extend: {
      colors: {
        // Dark Mode Palette (from brand guide)
        'dark-primary-background': '#111214',
        'dark-primary-text': '#E5E6EB',
        'dark-accent-blue': '#4080FF',
        'dark-secondary-ui': '#3A3B3F',
        'dark-subtle-text': '#86909C',
        'dark-success': '#28A745',
        'dark-error': '#DC3545',

        // Basic Light Mode Palette (derived for readability)
        'light-primary-background': '#FFFFFF',
        'light-primary-text': '#171717',
        'light-accent-blue': '#4080FF', // Keep accent blue consistent
        'light-secondary-ui': '#F0F0F0',
        'light-subtle-text': '#6B7280',
        'light-success': '#28A745',
        'light-error': '#DC3545',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config
