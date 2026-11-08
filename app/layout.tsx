import type { Metadata, Viewport } from "next"
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
})

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Bile Developer — Horumariye Websayt · Muqdisho",
  description:
    "Bile Developer waa horumariye websayt oo ku nool Muqdisho. Waxaan dhisaa websaytiyo casri ah, degdeg ah oo leh animation nool.",
  keywords: [
    "Bile Developer",
    "horumariye websayt",
    "web developer Somalia",
    "Muqdisho",
    "Next.js",
    "portfolio",
  ],
  authors: [{ name: "Bile Developer" }],
  openGraph: {
    title: "Bile Developer — Horumariye Websayt",
    description:
      "Websaytiyo casri ah, degdeg ah oo leh animation nool. Muqdisho, Soomaaliya.",
    locale: "so_SO",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#06070a",
  colorScheme: "dark",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="so" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
