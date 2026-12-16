import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Button({ to, children, variant = 'dark', className = '', type = 'button' }) {
  const classes = `button button-${variant} ${className}`
  const content = <>{children}<ArrowUpRight size={16} strokeWidth={1.7} /></>
  return to ? <Link to={to} className={classes}>{content}</Link> : <button type={type} className={classes}>{content}</button>
}