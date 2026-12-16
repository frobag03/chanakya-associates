import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { Check } from 'lucide-react'
import Button from '../components/Button'

const steps = [
  ['01','An initial conversation','We begin by understanding the issue in your own words. This helps identify the people involved, the key events, the immediate concerns and what you hope to achieve.'],
  ['02','Review of relevant material','Where appropriate, we review the documents and information relevant to the matter. This may include agreements, correspondence, notices, records or previous proceedings.'],
  ['03','Assessment and options','We consider the facts alongside the applicable legal framework. The available options, likely procedural steps, practical considerations and possible risks can then be discussed.'],
  ['04','Preparation and action','If an engagement is agreed, the work is undertaken within the confirmed scope. This may involve drafting, correspondence, negotiation, filing or representation, as applicable.'],
  ['05','Communication and follow-through','We aim to keep communication clear and explain important developments, information requirements and next steps during the engagement.'],
]
export default function OurApproach() {
  return <>
    <PageHero eyebrow="HOW WE WORK" title={<>Careful thought.<br/><em>Clear next steps.</em></>} description="A structured approach helps clients understand the legal process, the information required and the decisions that may lie ahead."/>
    <section className="section"><div className="container approach-intro"><SectionHeading eyebrow="OUR WORKING METHOD" title="A process built around understanding" description="No two legal matters are exactly alike. The stages below describe a general approach and may vary depending on the nature, urgency and complexity of a matter."/></div><div className="container approach-timeline">{steps.map(([n,t,d])=><article className="timeline-row" key={n}><span className="timeline-number">{n}</span><div><h3>{t}</h3><p>{d}</p></div><Check size={17} className="timeline-check"/></article>)}</div></section>
    <section className="section soft-section"><div className="container"><div className="expect-grid"><div><p className="eyebrow">WHAT CLIENTS CAN EXPECT</p><h2>Clarity about the work, the process and the next step.</h2></div><ul><li>Professional and respectful communication.</li><li>Careful consideration of the information provided.</li><li>Discussion of the scope and nature of the proposed work.</li><li>Clear communication about documents and information required.</li><li>Confidential handling of information, subject to applicable law and professional obligations.</li></ul></div></div></section>
    <section className="section"><div className="container approach-cta"><h2>Every matter begins with understanding.</h2><p>Get in touch to share the broad details of your legal concern.</p><Button to="/contact">Start a conversation</Button></div></section>
  </>
}