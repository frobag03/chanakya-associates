import PageHero from '../components/PageHero'
import { teamMembers } from '../data/siteData'
import { ArrowUpRight } from 'lucide-react'

export default function OurTeam() {
  return <>
    <PageHero eyebrow="PEOPLE & EXPERIENCE" title={<>The people behind<br/><em>the practice.</em></>} description="Professional profiles and areas of focus for the lawyers and associates of Chanakya Associates."/>
    <section className="section"><div className="container"><div className="team-intro"><p className="eyebrow">OUR TEAM</p><p className="large-copy">A legal practice is built through the judgement, preparation and professional responsibility of the people who do the work.</p><p>Meet the professionals who contribute to the firm's work. Individual biographies, qualifications and enrolment information should be verified and completed before publication.</p></div><div className="team-grid">{teamMembers.map((m,i)=><article className="team-card" key={i}><div className="team-photo"><span>PROFILE<br/>PHOTO</span><small>0{i+1}</small></div><div className="team-info"><p className="eyebrow">{m.role}</p><h3>{m.name}</h3><p className="team-focus">{m.focus}</p><p>{m.bio}</p><span className="team-placeholder">Profile details to be confirmed <ArrowUpRight size={14}/></span></div></article>)}</div></div></section>
  </>
}