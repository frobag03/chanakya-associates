import { useState } from 'react'
import PageHero from '../components/PageHero'
import { MapPin, Mail, Phone, Clock, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', phone:'', matter:'', message:'' })
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => { e.preventDefault(); setSubmitted(true) }
  return <>
    <PageHero eyebrow="CONTACT" title={<>Let's begin with<br/><em>a conversation.</em></>} description="Tell us a little about the assistance you are looking for. You can use the form below or contact the office directly."/>
    <section className="section"><div className="container contact-grid">
      <div className="contact-details"><p className="eyebrow">GET IN TOUCH</p><h2>We are here to understand your enquiry.</h2><p className="muted-copy">Please share only a brief outline at this stage. Avoid sending confidential or highly sensitive documents until a formal engagement and appropriate communication channel have been confirmed.</p>
        <div className="contact-item"><MapPin/><div><strong>Office</strong><span>Office address to be confirmed<br/>New Delhi, India</span></div></div>
        <div className="contact-item"><Phone/><div><strong>Telephone</strong><a href="tel:+910000000000">+91 00000 00000</a></div></div>
        <div className="contact-item"><Mail/><div><strong>Email</strong><a href="mailto:contact@chanakyaassociates.in">contact@chanakyaassociates.in</a></div></div>
        <div className="contact-item"><Clock/><div><strong>Office hours</strong><span>Monday – Saturday · Timings to be confirmed</span></div></div>
      </div>
      <div className="contact-form-wrap"><p className="eyebrow">SEND AN ENQUIRY</p>{submitted ? <div className="form-success"><h3>Thank you for reaching out.</h3><p>Your details have been entered in this demo form. Connect a backend endpoint or email service before publishing to receive enquiries.</p><button className="text-link" onClick={()=>setSubmitted(false)}>Submit another enquiry <ArrowUpRight size={15}/></button></div> : <form onSubmit={submit} className="contact-form">
        <label>Full name<input required name="name" value={form.name} onChange={update} placeholder="Enter your name"/></label>
        <div className="form-two"><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="name@example.com"/></label><label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="+91"/></label></div>
        <label>Area of assistance<select required name="matter" value={form.matter} onChange={update}><option value="">Select a practice area</option><option>Corporate & Commercial Law</option><option>Civil Litigation</option><option>Criminal Law</option><option>Family & Matrimonial Law</option><option>Property & Real Estate</option><option>Contracts & Documentation</option><option>Intellectual Property</option><option>Other / Not sure</option></select></label>
        <label>Brief description<textarea required rows="5" name="message" value={form.message} onChange={update} placeholder="Please provide a brief, non-confidential outline of your enquiry."/></label>
        <label className="consent"><input type="checkbox" required/> <span>I understand that submitting this form does not create a lawyer-client relationship.</span></label>
        <button className="button button-dark" type="submit">Submit enquiry <ArrowUpRight size={16}/></button>
        <p className="form-note">This is a frontend demonstration. Form submission is not connected to an email service or database yet.</p>
      </form>}</div>
    </div></section>
  </>
}