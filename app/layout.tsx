import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Montserrat } from "next/font/google"
import { CartProvider } from "@/lib/cart-context"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
})

export const metadata: Metadata = {
  title: "KORAKAGAZ Fashions - Premium Women's Ethnic Wear",
  description:
    "Discover timeless fashion with KORAKAGAZ Fashions. Shop our exclusive collection of co-ord sets, kurta sets, and loungewear crafted for the modern woman.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${montserrat.variable} font-sans`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  )
}
