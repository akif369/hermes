import './globals.css'

export const metadata = {
  title: 'Hermes Website',
  description: 'Hello World Next.js site by Hermes Agent',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
