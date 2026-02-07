import './globals.css'
import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'BrightMinds - Student & Parent Portal',
  description: 'A colorful and engaging portal for primary school students and parents',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            className: 'fun-heading',
            style: {
              borderRadius: '20px',
              background: '#fff',
              color: '#333',
              padding: '16px',
              fontSize: '16px',
              fontWeight: '600',
            },
          }}
        />
      </body>
    </html>
  )
}
