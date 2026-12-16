import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <Link to="/" className="brand footer-brand">
              <span className="brand-mark"><span className="brand-monogram">CA</span></span>
              <span className="brand-copy"><strong>CHANAKYA</strong><small>ASSOCIATES · ADVOCATES & LEGAL CONSULTANTS</small></span>
            </Link>
            <p>Thoughtful legal counsel, clear communication and considered representation for individuals and organisations.</p>
          </div>
          <div className="footer-column"><h4>Explore</h4><Link to="/about">About the Firm</Link><Link to="/practice-areas">Practice Areas</Link><Link to="/our-team">Our Team</Link><Link to="/our-approach">Our Approach</Link><Link to="/insights">Legal Insights</Link></div>
          <div className="footer-column"><h4>Get in touch</h4><span><MapPin size={15}/> Office address to be added</span><a href="mailto:contact@chanakyaassociates.in"><Mail size={15}/> contact@chanakyaassociates.in</a><a href="tel:+910000000000"><Phone size={15}/> +91 00000 00000</a><Link to="/contact" className="footer-link">Send an enquiry <ArrowUpRight size={14}/></Link></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Chanakya Associates. All rights reserved.</span>
          <div><Link to="/disclaimer">Disclaimer</Link><Link to="/privacy-policy">Privacy Policy</Link></div>
        </div>
        <p className="footer-note">The information on this website is for general informational purposes only and does not constitute legal advice or create a lawyer-client relationship.</p>
      </div>
    </footer>
  )
}