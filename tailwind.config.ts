import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
	],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			brand: {
  				navy: 'hsl(var(--brand-navy))',
  				'navy-foreground': 'hsl(var(--brand-navy-foreground))',
  				'navy-light': 'hsl(var(--brand-navy-light))',
  				'navy-dark': 'hsl(var(--brand-navy-dark))',
  				blue: 'hsl(var(--brand-blue))',
  				'blue-foreground': 'hsl(var(--brand-blue-foreground))',
  				'blue-light': 'hsl(var(--brand-blue-light))',
  				'blue-dark': 'hsl(var(--brand-blue-dark))',
  				teal: 'hsl(var(--brand-teal))',
  				'teal-foreground': 'hsl(var(--brand-teal-foreground))',
  				'teal-light': 'hsl(var(--brand-teal-light))',
  				'teal-dark': 'hsl(var(--brand-teal-dark))',
  				'teal-50': 'hsl(var(--brand-teal-50))',
  				'teal-100': 'hsl(var(--brand-teal-100))',
  				'teal-200': 'hsl(var(--brand-teal-200))',
  				yellow: 'hsl(var(--brand-yellow))',
  				'yellow-foreground': 'hsl(var(--brand-yellow-foreground))',
  				'yellow-light': 'hsl(var(--brand-yellow-light))',
  				'yellow-dark': 'hsl(var(--brand-yellow-dark))',
  				'yellow-50': 'hsl(var(--brand-yellow-50))',
  				'yellow-100': 'hsl(var(--brand-yellow-100))',
  				'yellow-200': 'hsl(var(--brand-yellow-200))',
  				neutral: 'hsl(var(--brand-neutral))'
  			},
  			boxShadow: {
  				'soft': '0 2px 8px rgba(0, 0, 0, 0.04)',
  				'medium': '0 4px 16px rgba(0, 0, 0, 0.08)',
  				'strong': '0 8px 32px rgba(0, 0, 0, 0.12)',
  				'teal-glow': '0 4px 20px rgba(35, 191, 203, 0.3)',
  				'yellow-glow': '0 4px 20px rgba(219, 227, 83, 0.3)',
  				'navy-glow': '0 4px 20px rgba(35, 50, 80, 0.3)',
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			'fade-in': {
  				from: {
  					opacity: '0',
  					transform: 'translateY(10px)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'fade-in': 'fade-in 0.6s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config

