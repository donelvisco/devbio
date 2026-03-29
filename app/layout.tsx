import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DevByElvis | Web Developer, App Developer & Brand Designer',
  description: 'Elvis Marshal - Creative developer specializing in web development, mobile apps, and brand design. Let\'s build something extraordinary together.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
