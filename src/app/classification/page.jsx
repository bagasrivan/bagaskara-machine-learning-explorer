import { Suspense } from 'react'
import AlgorithmList from '../../features/AlgorithmList'

export default function ClassificationPage() {
  return <Suspense><AlgorithmList taskKey="classification" /></Suspense>
}
