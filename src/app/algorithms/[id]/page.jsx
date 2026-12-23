'use client'

import { useParams } from 'next/navigation'
import AlgorithmDetail from '../../../components/algorithms/AlgorithmDetail'
import { allAlgorithms, getAlgorithmDetail } from '../../../data/algorithms'
import NotFound from '../../../features/NotFound'

export default function AlgorithmDetailPage() {
  const { id } = useParams()
  const algorithm = allAlgorithms.find((item) => item.id === id)
  if (!algorithm) return <NotFound />
  return <AlgorithmDetail algorithm={algorithm} detail={getAlgorithmDetail(id)} />
}
