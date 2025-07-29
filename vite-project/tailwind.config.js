import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

/** @type {import('tailwindcss').Config} */
export const content = [
  "./src/**/*.{js,jsx,ts,tsx}", // Catches all JS/JSX/TS/TSX files in src/ and its subdirectories
  "./public/index.html", // Catches your main HTML file
];
export const theme = {
  extend: {},
};
export const plugins = [];