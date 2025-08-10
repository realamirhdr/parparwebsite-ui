/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                fell: ['"IM Fell English"', 'serif'],
            }
        },
    },
    plugins: [
        require('tailwindcss-textshadow'),
        require('@tailwindcss/line-clamp')
    ],
};