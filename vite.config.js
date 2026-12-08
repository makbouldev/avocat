import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import testimonials from './testimonials.config.js'

const publicTestimonials = testimonials
  .filter(({ authentic, publicationAllowed, quote }) =>
    authentic === true && publicationAllowed === true &&
    typeof quote === 'string' && quote.trim(),
  )
  .map(({ quote, attribution }) => ({
    quote: quote.trim(),
    attribution: typeof attribution === 'string' ? attribution.trim() : '',
  }))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __PUBLIC_TESTIMONIALS__: JSON.stringify(publicTestimonials) },
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/testimonials.config.js'],
    },
  },
})
