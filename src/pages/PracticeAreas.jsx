import PageHero from '../components/PageHero'
import PracticeCard from '../components/PracticeCard'
import { practiceAreas } from '../data/siteData'
import Button from '../components/Button'

export default function PracticeAreas() {
  return <>
    <PageHero eyebrow="OUR SERVICES" title={<>Legal support for<br/><em>complex, everyday matters.</em></>} description="Explore the areas in which Chanakya Associates may be able to assist. The precise scope of services is subject to the facts of each matter and the firm's confirmed practice."/>
    <section className="section"><div className="container"><div className="practice-intro"><p className="eyebrow">AREAS OF PRACTICE</p><p className="large-copy">Different legal issues call for different perspectives. We organise our work around the nature of the matter, the applicable legal framework and the assistance required.</p></div><div className="practice-list practice-list-large">{practiceAreas.map(item=><PracticeCard key={item.slug} item={item}/>)}</div></div></section>
    <section className="section section-cta compact-cta"><div className="container cta-inner"><p className="eyebrow">NEED GUIDANCE?</p><h2>Let's understand the matter<br/><em>before deciding the next step.</em></h2><Button to="/contact" variant="light">Make an enquiry</Button><span className="cta-mark">CA</span></div></section>
  </>
}