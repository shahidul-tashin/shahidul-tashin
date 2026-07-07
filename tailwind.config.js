/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6',
        ink: '#12203A',
        slate: '#5B6472',
        line: '#E1DFD8',
        brass: '#96723C',
        'brass-soft': '#F1E7D6',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1080px',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        corporate_brass: {
          primary: '#12203A',
          'primary-content': '#FAF9F6',
          secondary: '#96723C',
          'secondary-content': '#FAF9F6',
          accent: '#96723C',
          neutral: '#5B6472',
          'base-100': '#FAF9F6',
          'base-200': '#F1E7D6',
          'base-300': '#E1DFD8',
          'base-content': '#12203A',
          info: '#5B6472',
          success: '#4B7B5C',
          warning: '#B8863B',
          error: '#A64C4C',
        },
      },
    ],
    darkTheme: false,
    base: true,
    utils: true,
    logs: false,
  },
}
