import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import 'primeicons/primeicons.css'

import PrimeVue from 'primevue/config';
import type { ThemeOptions } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Material from '@primeuix/themes/material'

import { definePreset } from '@primeuix/themes';
import { option } from '@primeuix/themes/aura/autocomplete';

const app = createApp(App);


const MyPreset = definePreset(Aura, {
  name: 'my-preset',
  semantic: {
    colorScheme: {
      light: {
        primary: {
          50: '#f7edee',
          100: '#f0dbdc',
          200: '#e1b7ba',
          300: '#d29397',
          400: '#c36f75',
          500: '#b44b52',
          600: '#903c42',
          700: '#6c2d31',
          800: '#481e21',
          900: '#240f10',
          950: '#120808'
        },

        surface: {
          50: '#edf7f1',
          100: '#dbf0e3',
          200: '#b7e1c6',
          300: '#93d2aa',
          400: '#6fc38e',
          500: '#4bb472',
          600: '#3c905b',
          700: '#2d6c44',
          800: '#1e482d',
          900: '#0f2417',
          950: '#08120b',
          0: '#edf7f1' // mantener soporte interno
        },

        root: {
          background: '{surface.0}',
          color: '{surface.700}'
        },

        subtitle: {
          color: '{surface.500}'
        }
      },

      dark: {
        primary: {
          50: '#120808',
          100: '#240f10',
          200: '#481e21',
          300: '#6c2d31',
          400: '#903c42',
          500: '#b44b52',
          600: '#c36f75',
          700: '#d29397',
          800: '#e1b7ba',
          900: '#f0dbdc',
          950: '#f7edee'
        },

        surface: {
          50: '#08120b',
          100: '#0f2417',
          200: '#1e482d',
          300: '#2d6c44',
          400: '#3c905b',
          500: '#4bb472',
          600: '#6fc38e',
          700: '#93d2aa',
          800: '#b7e1c6',
          900: '#dbf0e3',
          950: '#edf7f1',
          0: '#08120b'
        },

        root: {
          background: '{surface.900}',
          color: '{surface.0}'
        },

        subtitle: {
          color: '{surface.400}'
        }
      }
    }
  }
});


app.use(PrimeVue, {
  theme: {
    preset: MyPreset,
    options: {
      darkModeSelector: '.dark'
    }
  },
});

app.mount('#app');
