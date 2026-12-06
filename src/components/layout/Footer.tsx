import Icon from '../ui/Icon'
import { brand, navLinks, services, socials } from '../../data/content'
import { handleNavClick, withBase } from '../../router'
import './Footer.css'

const BASE_URL = import.meta.env.BASE_URL

const explore = [
  ...navLinks.map((link) => ({ label: link.label, href: `${BASE_URL}#${link.id}` })),
  { label: 'Success stories', href: `${BASE_URL}#stories` },
  { label: 'BMI calculator', href: `${BASE_URL}#bmi` },
  { label: 'FAQ', href: `${BASE_URL}#faq` },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a className="brand" href={`${BASE_URL}#home`} aria-label="Forgehaus Fitness — back to top">
            <span className="brand__mark">
              <Icon name="zap" size={20} />
            </span>
            <span className="brand__text">
              FORGEHAUS
              <span>FITNESS</span>
            </span>
          </a>
          <p>
            A coach-led performance studio in Kathmandu. Premium equipment, small groups and
            programmes built around real life.
          </p>
          <div className="footer__socials">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Forgehaus Fitness on ${social.label}`}
              >
                <Icon name={social.icon} size={18} />
              </a>
            ))}
          </div>
        </div>

        <nav className="footer__col" aria-labelledby="footer-explore">
          <h3 id="footer-explore">Explore</h3>
          <ul>
            {explore.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3>Services</h3>
          <ul>
            {services.slice(0, 6).map((service) => (
              <li key={service.title}>
                <a href={`${BASE_URL}#services`}>{service.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__visit">
          <h3>Visit us</h3>
          <address>
            {brand.address}
          </address>
          <a href={brand.phoneHref}>
            <Icon name="phone" size={15} />
            {brand.phone}
          </a>
          <a href={brand.emailHref}>
            <Icon name="mail" size={15} />
            {brand.email}
          </a>
          <p className="footer__hours">
            {brand.hours}
            <br />
            {brand.hoursSunday}
          </p>
        </div>
      </div>

      <div className="footer__watermark" aria-hidden="true">
        FORGEHAUS
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} Forgehaus Fitness. All rights reserved. Fictional demo brand — names, contact
          details, prices and member stories are illustrative, not a real business.
        </p>
        <div className="footer__legal">
          <a href={withBase('/privacy')} onClick={handleNavClick('/privacy')}>Privacy</a>
          <a href={withBase('/terms')} onClick={handleNavClick('/terms')}>Terms</a>
        </div>
      </div>
    </footer>
  )
}
