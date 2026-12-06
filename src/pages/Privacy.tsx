import LegalPage from './LegalPage'

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy"
      eyebrow="Demo page"
      intro="This is a fictional demo website. It is not a real business."
    >
      <section>
        <h2>No personal data is collected</h2>
        <p>
          This website does not collect, store, or share any personal data. There is no account
          system, no sign-up, no cookies, no analytics and no tracking added by this site.
        </p>
      </section>

      <section>
        <h2>Forms do not send or store anything</h2>
        <p>
          The contact form and any other form on this site are demo-only. Nothing you type is sent
          anywhere, saved, or kept. No message is delivered to anyone.
        </p>
      </section>

      <section>
        <h2>Contact details are placeholders</h2>
        <p>
          Any phone number, email address, physical address, name, or social link shown on this
          site is a placeholder for illustration. They do not belong to a real person or business
          and are not monitored.
        </p>
      </section>

      <section>
        <h2>Sample content</h2>
        <p>
          All content — including staff names, member testimonials, class schedules, prices, and
          results — is fictional sample material created for a demo. It is not real information
          about any real person or company.
        </p>
      </section>

      <p className="legal__note">
        Because no personal data is collected, there is nothing for us to share, sell, retain, or
        delete.
      </p>
    </LegalPage>
  )
}
