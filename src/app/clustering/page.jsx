import { Suspense } from 'react'
import AlgorithmList from '../../features/AlgorithmList'

export default function ClusteringPage() {
  return <Suspense><AlgorithmList taskKey="clustering" /></Suspense>
}
