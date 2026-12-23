import { Suspense } from 'react'
import AlgorithmList from '../../features/AlgorithmList'

export default function RegressionPage() {
  return <Suspense><AlgorithmList taskKey="regression" /></Suspense>
}
