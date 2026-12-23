import './globals.css'
import DashboardLayout from '../components/layout/DashboardLayout'

export const metadata = {
  title: 'Machine Learning Explorer — Reference Library',
  description: 'Explore machine learning algorithms, tasks, categories, and supported input types.',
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
