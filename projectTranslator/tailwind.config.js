export const content = ['./src/**/*.{js,jsx,ts,tsx}'];
export const theme = {
  extend: {
    keyframes: {
      'fade-in': {
        '0%': { opacity: 0 },
        '100%': { opacity: 1 },
      },
      'fade-in-up': {
        '0%': { opacity: 0, transform: 'translateY(20px)' },
        '100%': { opacity: 1, transform: 'translateY(0)' },
      },
      'slide-down': {
        '0%': { opacity: 0, transform: 'translateY(-20px)' },
        '100%': { opacity: 1, transform: 'translateY(0)' },
      },
      'slide-up': {
        '0%': { opacity: 0, transform: 'translateY(20px)' },
        '100%': { opacity: 1, transform: 'translateY(0)' },
      },
    },
    animation: {
      'fade-in': 'fade-in 1s ease-out',
      'fade-in-up': 'fade-in-up 0.8s ease-out',
      'slide-down': 'slide-down 0.8s ease-out',
      'slide-up': 'slide-up 0.8s ease-out',
    },
  },
};
export const plugins = [];
