import { ArrowDown, ArrowUpRight, Check, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import PracticeCard from '../components/PracticeCard'
import { practiceAreas, insights } from '../data/siteData'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT LEGAL COUNSEL</p>
            <h1>Clarity in law.<br/><em>Confidence</em> in every decision.</h1>
            <p className="hero-lead">Thoughtful legal guidance and professional representation, grounded in a clear understanding of your circumstances.</p>
            <div className="hero-actions"><Button to="/contact">Discuss your matter</Button><Button to="/practice-areas" variant="outline">Explore our work</Button></div>
            <div className="hero-footnote"><span className="small-rule"/> A considered approach to every matter.</div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1100&q=85" alt="Law books and legal reference materials" />
            <div className="hero-image-caption"><span>CHANAKYA ASSOCIATES</span><span>LEGAL COUNSEL & REPRESENTATION</span></div>
            <div className="hero-index">01 <span>/</span> 07</div>
          </div>
        </div>
        <a className="scroll-cue" href="#introduction"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section id="introduction" className="section section-intro">
        <div className="container intro-grid">
          <div><p className="eyebrow">01 / THE FIRM</p><p className="intro-side-note">A thoughtful partner<br/>in matters that matter.</p></div>
          <div className="intro-main">
            <h2>Legal matters deserve more than a standard response.</h2>
            <p className="large-copy">Every legal matter has its own context. The details, the people involved and the decisions ahead all deserve careful attention.</p>
            <p>At Chanakya Associates, we take time to understand the matter before considering the way forward. Our work is guided by preparation, clear communication and a practical understanding of the legal issues involved. We aim to make complex processes easier to navigate while keeping clients informed at every important stage.</p>
            <Link to="/about" className="text-link">Discover the firm <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section className="section section-practices">
        <div className="container">
          <div className="section-topline"><p className="eyebrow">02 / WHAT WE DO</p><span>LEGAL SERVICES</span></div>
          <div className="practice-heading-row"><SectionHeading title="Areas of practice" description="A broad range of legal services, approached with focus and an understanding of the issues that matter to you."/><Link to="/practice-areas" className="text-link desktop-only">View all practice areas <ArrowUpRight size={16}/></Link></div>
          <div className="practice-list">{practiceAreas.slice(0, 6).map(item => <PracticeCard key={item.slug} item={item}/>)}</div>
          <div className="mobile-only mobile-all"><Button to="/practice-areas" variant="outline">View all practice areas</Button></div>
        </div>
      </section>

      <section className="section section-philosophy">
        <div className="container philosophy-grid">
          <div className="philosophy-image"><img src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1000&q=85" alt="Law library with rows of legal books"/><span>PREPARATION · PERSPECTIVE · PURPOSE</span></div>
          <div className="philosophy-copy"><p className="eyebrow">03 / OUR PHILOSOPHY</p><h2>Good counsel begins with listening.</h2><p>We believe sound legal guidance starts by understanding what has happened, what is at stake and what outcome the client is seeking. That understanding shapes the questions we ask, the documents we review and the options we discuss.</p><p>Our role is to help clients see their legal position more clearly and make considered decisions with the benefit of professional guidance.</p><Button to="/our-approach" variant="outline">How we work</Button></div>
        </div>
      </section>

      <section className="section section-values">
        <div className="container">
          <SectionHeading eyebrow="04 / WHAT GUIDES US" title="Principles behind our practice" description="The quality of legal work is shaped not only by knowledge, but also by the way that knowledge is applied."/>
          <div className="values-grid">
            {[['01','Integrity','Acting with honesty, discretion and professional responsibility.'],['02','Preparation','Giving proper attention to facts, documents and applicable law.'],['03','Clarity','Communicating legal issues and next steps in a straightforward manner.'],['04','Commitment','Approaching each engagement with care and consistency.']].map(([n,t,d])=><div className="value-item" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section section-process">
        <div className="container process-grid">
          <div><p className="eyebrow">05 / THE PROCESS</p><h2>A clear process.<br/><em>A considered way forward.</em></h2><p className="muted-copy">We aim to make each stage understandable, so clients know what information is needed and what to expect next.</p><Link to="/our-approach" className="text-link">Explore our approach <ArrowUpRight size={16}/></Link></div>
          <div className="process-steps">{[['01','Listen & understand','We begin by hearing your concerns and gathering the relevant background.'],['02','Review & assess','We consider the facts, available documents and legal position.'],['03','Discuss the options','We explain possible routes and the practical considerations involved.'],['04','Act & communicate','Where engaged, we proceed with preparation and keep communication clear.']].map(([n,t,d])=><div className="process-step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div>
        </div>
      </section>

      <section className="section section-insights">
        <div className="container">
          <div className="insights-header"><SectionHeading eyebrow="06 / PERSPECTIVES" title="Legal insights & updates" description="Accessible explanations of legal topics, practical considerations and developments that may be relevant to individuals and businesses."/><Link to="/insights" className="text-link desktop-only">All insights <ArrowUpRight size={16}/></Link></div>
          <div className="insight-grid">{insights.map((item,i)=><Link to="/insights" className="insight-card" key={item.title}><div className={`insight-image insight-image-${i+1}`}><span>0{i+1}</span></div><div className="insight-meta">{item.category}<span>{item.date}</span></div><h3>{item.title}</h3><p>{item.excerpt}</p><span className="text-link">Read article <ArrowUpRight size={15}/></span></Link>)}</div>
        </div>
      </section>

      <section className="section section-cta">
        <div className="container cta-inner"><p className="eyebrow">START A CONVERSATION</p><h2>When the next step matters,<br/><em>start with a clear conversation.</em></h2><p>Share a brief outline of your legal concern. Our team can help you understand the appropriate next step.</p><Button to="/contact" variant="light">Contact Chanakya Associates</Button><span className="cta-mark">CA</span></div>
      </section>
    </>
  )
}