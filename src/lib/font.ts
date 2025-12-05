// src/lib/font.ts
import {
  Roboto,
  Open_Sans,
  Lato,
  Montserrat,
  Oswald,
  Raleway,
  Poppins,
  Playfair_Display,
  Merriweather,
  Dancing_Script,
} from 'next/font/google'

/**
 * IMPORTANT:
 * Font loader calls (e.g. Oswald({...})) MUST be at module scope and
 * assigned to consts so Next can statically analyze and optimize them.
 *
 * Adjust subsets/weights if you need different variants.
 */

/* Module-scope font loaders */
export const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
  variable: '--font-roboto',
})

export const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  display: 'swap',
  variable: '--font-open-sans',
})

export const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
  variable: '--font-lato',
})

export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
  variable: '--font-montserrat',
})

export const oswald = Oswald({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-oswald',
})

export const raleway = Raleway({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-raleway',
})

export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
})

export const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-playfair-display',
})

export const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
  variable: '--font-merriweather',
})

export const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-dancing-script',
})

/**
 * Human-readable map: keys match your fontFamilyItems names.
 * Values expose className and variable for easy usage in components.
 */
export const fonts: Record<string, { className: string; variable?: string }> = {
  Roboto: { className: roboto.className, variable: roboto.variable },
  'Open Sans': { className: openSans.className, variable: openSans.variable },
  Lato: { className: lato.className, variable: lato.variable },
  Montserrat: {
    className: montserrat.className,
    variable: montserrat.variable,
  },
  Oswald: { className: oswald.className, variable: oswald.variable },
  Raleway: { className: raleway.className, variable: raleway.variable },
  Poppins: { className: poppins.className, variable: poppins.variable },
  'Playfair Display': {
    className: playfairDisplay.className,
    variable: playfairDisplay.variable,
  },
  Merriweather: {
    className: merriweather.className,
    variable: merriweather.variable,
  },
  'Dancing Script': {
    className: dancingScript.className,
    variable: dancingScript.variable,
  },
}

/* your original list (exported) */
export const fontFamilyItems: { name: string }[] = [
  { name: 'Roboto' },
  { name: 'Open Sans' },
  { name: 'Lato' },
  { name: 'Montserrat' },
  { name: 'Oswald' },
  { name: 'Raleway' },
  { name: 'Poppins' },
  { name: 'Playfair Display' },
  { name: 'Merriweather' },
  { name: 'Dancing Script' },
]

/**
 * Helpers
 * - getFontClassName(name): returns the className for a font (fallbacks to Oswald)
 * - getFontVariableClass(name): returns the variable class (in case you use variable approach)
 *
 * These helpers match font names case-insensitively and ignoring extra spaces.
 */

function normalizeKey(s?: string) {
  return (s || '').toString().trim().toLowerCase().replace(/\s+/g, '')
}

export function getFontClassName(name?: string): string {
  if (!name) return oswald.className
  const normalized = normalizeKey(name)
  // try exact match by human-readable key first
  const humanMatch = Object.keys(fonts).find(
    (k) => normalizeKey(k) === normalized,
  )
  if (humanMatch) return fonts[humanMatch].className
  // fallback to matching by const variable names (roboto, oswald, etc.)
  switch (normalized) {
    case 'roboto':
      return roboto.className
    case 'opensans':
      return openSans.className
    case 'lato':
      return lato.className
    case 'montserrat':
      return montserrat.className
    case 'oswald':
      return oswald.className
    case 'raleway':
      return raleway.className
    case 'poppins':
      return poppins.className
    case 'playfairdisplay':
      return playfairDisplay.className
    case 'merriweather':
      return merriweather.className
    case 'dancingscript':
      return dancingScript.className
    default:
      return oswald.className
  }
}

export function getFontVariableClass(name?: string): string | undefined {
  if (!name) return oswald.variable
  const normalized = normalizeKey(name)
  const humanMatch = Object.keys(fonts).find(
    (k) => normalizeKey(k) === normalized,
  )
  if (humanMatch) return fonts[humanMatch].variable
  switch (normalized) {
    case 'roboto':
      return roboto.variable
    case 'opensans':
      return openSans.variable
    case 'lato':
      return lato.variable
    case 'montserrat':
      return montserrat.variable
    case 'oswald':
      return oswald.variable
    case 'raleway':
      return raleway.variable
    case 'poppins':
      return poppins.variable
    case 'playfairdisplay':
      return playfairDisplay.variable
    case 'merriweather':
      return merriweather.variable
    case 'dancingscript':
      return dancingScript.variable
    default:
      return oswald.variable
  }
}
