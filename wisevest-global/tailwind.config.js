/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F6F8F7',
        surface: '#FFFFFF',
        surface2: '#EFF3F1',
        line: '#E2E7E4',
        ink: '#0F172A',
        muted: '#5B6770',
        neon: '#0F3D33',
        lime: '#BBEC04',
        emerald: '#0B3D3B',
        'brand-soft': 'rgba(15,61,51,.06)',
        violet: '#0B322A',
        orchid: '#0F3D33',
        danger: '#B4233C',
        amber: '#8A6500',
      },
      fontFamily: {
        head: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 8px 24px -4px rgba(15,61,51,.18)',
        card: '0 1px 3px rgba(15,23,42,.04), 0 8px 24px -12px rgba(15,61,51,.08)',
        elevated: '0 20px 50px -12px rgba(11,61,59,.16)',
      },
      borderRadius: { xl2: '16px' },
    },
  },
  plugins: [],
}
