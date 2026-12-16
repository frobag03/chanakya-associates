import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function PracticeCard({ item }) {
  return (
    <Link to={`/practice-areas/${item.slug}`} className="practice-row">
      <span className="practice-number">{item.number}</span>
      <div className="practice-copy"><h3>{item.title}</h3><p>{item.short}</p></div>
      <span className="practice-arrow"><ArrowUpRight size={20}/></span>
    </Link>
  )
}