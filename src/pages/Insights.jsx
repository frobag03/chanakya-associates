import PageHero from '../components/PageHero'
import { insights } from '../data/siteData'
import { ArrowUpRight } from 'lucide-react'

export default function Insights() {
  return <>
    <PageHero eyebrow="KNOWLEDGE & PERSPECTIVE" title={<>Legal ideas, explained<br/><em>with clarity.</em></>} description="General information and practical perspectives on legal topics relevant to individuals, families and businesses."/>
    <section className="section"><div className="container"><div className="insight-feature"><div className="insight-feature-image"><span>LEGAL<br/>PERSPECTIVES</span></div><div><p className="eyebrow">FROM THE JOURNAL</p><h2>Understanding the legal details behind everyday decisions.</h2><p>Legal awareness can help people ask better questions, recognise when advice may be needed and approach important decisions with greater confidence.</p><p className="muted-copy">Articles on this page are intended for general information and should not be treated as legal advice for a specific situation.</p></div></div><div className="journal-list">{insights.map((a,i)=><article className="journal-row" key={a.title}><span className="journal-number">0{i+1}</span><div><span className="eyebrow">{a.category} · {a.date}</span><h3>{a.title}</h3><p>{a.excerpt}</p><details><summary>Read overview <ArrowUpRight size={15}/></summary><p>{a.body}</p></details></div></article>)}</div></div></section>
  </>
}