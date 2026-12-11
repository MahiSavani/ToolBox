import { Mail } from 'lucide-react'
import InfoPageLayout from '../components/InfoPageLayout'
import { infoPageSeo } from '../data/seoMetadata'

const contactEmail = 'mahisavani29@gmail.com'

function handleContactSubmit(event) {
  event.preventDefault()
  const form = event.currentTarget
  if (!form.reportValidity()) return

  const formData = new FormData(form)
  const name = String(formData.get('name')).trim()
  const email = String(formData.get('email')).trim()
  const subject = String(formData.get('subject')).trim()
  const message = String(formData.get('message')).trim()
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
  const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  window.location.href = mailtoUrl
}

export default function ContactPage({ theme, onToggleTheme }) {
  return (
    <InfoPageLayout seo={infoPageSeo['/contact']} theme={theme} onToggleTheme={onToggleTheme}>
      <p className="info-page-kicker">Contact</p>
      <h1>Get in touch</h1>
      <p className="info-page-lead">Have a question or suggestion about ToolBox? Send us a message.</p>

      <p className="contact-email">
        <Mail size={17} aria-hidden="true" />
        Email us directly: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </p>

      <section className="info-page-section">
        <h2>Send a message</h2>
        <form className="contact-form" onSubmit={handleContactSubmit}>
          <div className="contact-form-row">
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" type="text" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="6" required />
          </label>
          <button className="button button-primary" type="submit">Send Message</button>
          <p className="contact-form-note">
            Send Message opens your email application with the details filled in. Your message is not sent until you send it from that application.
          </p>
        </form>
      </section>
    </InfoPageLayout>
  )
}
