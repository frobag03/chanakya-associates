import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import { practiceAreas } from '../data/siteData'

export default function PracticeDetail() {
  const { slug } = useParams()
  const item = practiceAreas.find(p => p.slug === slug)
  if (!item) return <div className="container not-found"><h1>Practice area not found</h1><Link to="/practice-areas">Return to practice areas</Link></div>
  return <>
    <PageHero eyebrow={`PRACTICE AREA / ${item.number}`} title={<>{item.title.split(' & ').length > 1 ? item.title : item.title}<br/><em>Legal guidance and support.</em></>} description={item.short}/>
    <section className="section"><div className="container detail-grid"><div><p className="eyebrow">OVERVIEW</p><h2>Understanding the details is where effective legal work begins.</h2></div><div><p className="large-copy">{item.description}</p><p>Every matter is different. The relevant facts, documents, deadlines and applicable legal provisions will influence the advice and assistance that may be appropriate. We begin by understanding the circumstances and identifying the questions that need to be considered.</p><p>Any proposed engagement, scope of work and professional fees should be discussed and confirmed separately before legal services are undertaken.</p></div></div></section>
    <section className="section soft-section"><div className="container services-detail"><div><p className="eyebrow">HOW WE MAY ASSIST</p><h2>Areas of assistance</h2><p className="muted-copy">The following is an indicative list. Availability and scope should be confirmed directly with the firm.</p></div><ul>{item.services.map(s=><li key={s}><span><ArrowUpRight size={16}/></span>{s}</li>)}</ul></div></section>
    <section className="section"><div className="container detail-bottom"><Link to="/practice-areas" className="text-link"><ArrowLeft size={15}/> All practice areas</Link><div><h2>Discuss your legal requirements.</h2><p>Share a brief outline of your matter so the appropriate next step can be considered.</p><Button to="/contact">Contact the firm</Button></div></div></section>
  </>
}