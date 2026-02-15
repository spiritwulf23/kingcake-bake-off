import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Mardi Gras King Cake Bake-Off 2026',
  description: 'Who bakes the best King Cake? Join us for the ultimate Mardi Gras baking competition!',
  keywords: ['Mardi Gras', 'King Cake', 'Bake Off', 'New Orleans', 'Baking Competition'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="noise-overlay" />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
