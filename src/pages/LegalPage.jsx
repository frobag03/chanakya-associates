import PageHero from '../components/PageHero'
export default function LegalPage({ type }) {
  const privacy = type === 'privacy'
  return <><PageHero eyebrow="LEGAL INFORMATION" title={privacy ? <>Privacy<br/><em>Policy.</em></> : <>Website<br/><em>Disclaimer.</em></>} description={privacy ? 'How information submitted through this website should be handled.' : 'Important information about the use of this website and its content.'}/><section className="section"><div className="container legal-copy"><p className="eyebrow">LAST UPDATED: TO BE CONFIRMED</p>{privacy ? <>
    <h2>1. Information you provide</h2><p>If you contact the firm through this website, information such as your name, email address, telephone number and the details you choose to include in your enquiry may be collected. Please do not submit confidential or sensitive documents through an unverified channel.</p>
    <h2>2. Use of information</h2><p>Information may be used to review and respond to an enquiry, communicate with you, maintain appropriate records and comply with applicable legal or professional obligations.</p>
    <h2>3. Sharing and security</h2><p>Information should be accessed only by authorised persons and should not be disclosed except where required for the stated purpose, with appropriate consent, or as required by law. Reasonable safeguards should be maintained.</p>
    <h2>4. Retention and your choices</h2><p>Information should be retained only for as long as reasonably required for the purpose for which it was collected or as required by applicable law. You may contact the firm to raise a privacy-related query.</p>
    <h2>5. Contact</h2><p>Replace this draft with the firm's approved privacy policy and verified contact details before publishing.</p>
  </> : <>
    <h2>General information only</h2><p>The content on this website is provided for general informational purposes. It is not intended to be, and should not be relied upon as, legal advice or a legal opinion on any particular facts or circumstances.</p>
    <h2>No lawyer-client relationship</h2><p>Accessing this website, reading its content or submitting an enquiry through a contact form does not by itself create a lawyer-client relationship with Chanakya Associates or any of its lawyers.</p>
    <h2>No guarantee of outcome</h2><p>Any description of services or legal processes is general in nature. The outcome of a legal matter depends on its facts, evidence, applicable law and other circumstances. No result is promised or guaranteed.</p>
    <h2>Independent advice</h2><p>You should obtain advice from a qualified legal professional regarding your specific situation before acting or refraining from acting on the basis of information found on this website.</p>
    <h2>Professional and regulatory compliance</h2><p>This website and its content must be reviewed and adapted to comply with applicable Indian law, Bar Council rules and professional conduct requirements before publication. No information on this draft site should be interpreted as a solicitation or advertisement for legal work.</p>
  </>}</div></section></>
}