import { Link } from 'react-router-dom'
import InfoPageLayout from '../components/InfoPageLayout'
import { infoPageSeo } from '../data/seoMetadata'

export default function PrivacyPolicyPage({ theme, onToggleTheme }) {
  return (
    <InfoPageLayout seo={infoPageSeo['/privacy-policy']} theme={theme} onToggleTheme={onToggleTheme}>
      <p className="info-page-kicker">Privacy</p>
      <h1>Privacy Policy</h1>
      <p className="info-page-lead">
        This policy explains what information ToolBox handles and how the website’s tools and contact options work.
      </p>

      <section className="policy-section">
        <h2>Information we collect</h2>
        <p>
          ToolBox does not require an account and has no server-side contact form. Information entered into a tool remains in your browser. The theme preference and Pomodoro session settings are saved in your browser’s local storage.
        </p>
        <p>
          If you use the contact form, it opens your email application with the details you entered. ToolBox receives that information only if you choose to send the email.
        </p>
      </section>

      <section className="policy-section">
        <h2>How tools process your input</h2>
        <p>
          The available calculators, timers, text tools, and random tools process their inputs in your browser. The frontend does not upload those tool inputs to a ToolBox server.
        </p>
      </section>

      <section className="policy-section">
        <h2>Cookies and analytics</h2>
        <p>
          The current website does not configure analytics scripts or analytics and advertising cookies. Tool preferences use browser local storage, not cookies.
        </p>
      </section>

      <section className="policy-section">
        <h2>Third-party services</h2>
        <p>
          ToolBox is hosted by Vercel. Vercel processes website requests to provide its hosting service; refer to the <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">Vercel Privacy Policy</a> for its practices.
        </p>
        <p>
          The contact form uses your chosen email application and email provider. ToolBox does not currently integrate third-party analytics services.
        </p>
      </section>

      <section className="policy-section">
        <h2>Advertising</h2>
        <p>
          Google AdSense and other advertising are not configured or active on this website. If advertising is added in the future, this policy will be updated before it is activated.
        </p>
      </section>

      <section className="policy-section">
        <h2>Policy updates</h2>
        <p>
          This policy may be updated when the website or its services change. The latest version will be available on this page with its update date.
        </p>
      </section>

      <section className="policy-section">
        <h2>Contact</h2>
        <p>
          Questions about this policy? Email <a href="mailto:mahisavani29@gmail.com">mahisavani29@gmail.com</a> or use the <Link to="/contact">Contact page</Link>.
        </p>
      </section>

      <p className="policy-updated">Last updated: December 11, 2026</p>
    </InfoPageLayout>
  )
}
