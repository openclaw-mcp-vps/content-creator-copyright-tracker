import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CopyGuard – Track Where Your Content Is Being Used',
  description: 'Monitors the web for unauthorized use of your images, videos, and text content, with automated DMCA takedown assistance.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3650de9a-03dc-4d0d-ad70-40fab842497a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
