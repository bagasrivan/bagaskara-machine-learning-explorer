import './globals.css'
import DashboardLayout from '../components/layout/DashboardLayout'

export const metadata = {
  title: 'Machine Learning Explorer — Reference Library',
  description: 'Explore machine learning algorithms, tasks, categories, and supported input types.',
  icons: {
    icon: '/ml-explorer-logo.jpg',
    shortcut: '/ml-explorer-logo.jpg',
    apple: '/ml-explorer-logo.jpg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <DashboardLayout>{children}</DashboardLayout>
      </body>
    </html>
  )
}
