import { Suspense } from 'react'
import AlgorithmList from '../../features/AlgorithmList'

export default function AssociationRulePage() {
  return <Suspense><AlgorithmList taskKey="associationRule" /></Suspense>
}
