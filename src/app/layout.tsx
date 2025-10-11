import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dice & Dragons - 3D Dice Roller for RPG',
  description: 'The ultimate 3D dice roller for D&D and tabletop RPGs. Realistic physics, stunning themes, and complete customization.',
  keywords: 'dice roller, D&D, dungeons and dragons, tabletop RPG, d20, dice app, pathfinder',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
