/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        surface2: 'var(--surface2)',
        line: 'var(--line)',
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        accent: {
          DEFAULT: 'var(--accent)',
          fg: 'var(--accent-fg)',
        },
        board: {
          DEFAULT: 'var(--board)',
          2: 'var(--board2)',
        },
        chalk: {
          DEFAULT: 'var(--chalk)',
          dim: 'var(--chalk-dim)',
        },
        yellow: {
          DEFAULT: 'var(--yellow)',
        },
        present: {
          DEFAULT: 'var(--present)',
          soft: 'var(--present-soft)',
        },
        past: {
          DEFAULT: 'var(--past)',
          soft: 'var(--past-soft)',
        },
        future: {
          DEFAULT: 'var(--future)',
          soft: 'var(--future-soft)',
        },
        role: {
          sub: 'var(--r-sub)',
          'sub-bg': 'var(--r-sub-bg)',
          aux: 'var(--r-aux)',
          'aux-bg': 'var(--r-aux-bg)',
          not: 'var(--r-not)',
          'not-bg': 'var(--r-not-bg)',
          verb: 'var(--r-verb)',
          'verb-bg': 'var(--r-verb-bg)',
          obj: 'var(--r-obj)',
          'obj-bg': 'var(--r-obj-bg)',
          adv: 'var(--r-adv)',
          'adv-bg': 'var(--r-adv-bg)',
          by: 'var(--r-by)',
          'by-bg': 'var(--r-by-bg)',
          rep: 'var(--r-rep)',
        },
        warn: {
          bg: 'var(--warn-bg)',
          fg: 'var(--warn-fg)',
        },
        err: {
          bg: 'var(--err-bg)',
          fg: 'var(--err-fg)',
        }
      },
      fontFamily: {
        display: ['Bricolage Grotesque', 'Segoe UI', 'system-ui', 'sans-serif'],
        body: ['Figtree', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'Consolas', 'monospace'],
        ur: ['Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', 'Noto Naskh Arabic', 'serif'],
        hi: ['Noto Sans Devanagari', 'Mangal', 'sans-serif'],
      },
      boxShadow: {
        card: 'var(--shadow)',
      }
    },
  },
  plugins: [],
}
