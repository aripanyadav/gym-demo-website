import LegalPage from './LegalPage'

export default function Terms() {
  return (
    <LegalPage
      title="Terms"
      eyebrow="Demo page"
      intro="This is a fictional demo website. It is not a real business."
    >
      <section>
        <h2>Demo only — not a real service</h2>
        <p>
          This website is a fictional demonstration. It is not a real business, and nothing on it
          constitutes an offer, a contract, or a real membership. No real services are provided.
        </p>
      </section>

      <section>
        <h2>No purchases or checkout</h2>
        <p>
          There is no payment, checkout, subscription, or booking system. Any prices or plans are
          illustrative sample content. Nothing can be bought, booked, or paid for on this site.
        </p>
      </section>

      <section>
        <h2>No personal data is collected</h2>
        <p>
          This site does not collect, store, or share personal data. Demo forms do not send or save
          anything. Contact details shown are placeholders and do not belong to a real person or
          business.
        </p>
      </section>

      <section>
        <h2>Sample content, no reliance</h2>
        <p>
          All content is fictional sample material. Member testimonials, results, staff details,
          schedules, and outcomes are illustrative and not real.
        </p>
      </section>

      <section>
        <h2>Not medical advice</h2>
        <p>
          Information on fitness, nutrition, rehabilitation, physiotherapy, and body-composition
          (including any BMI calculator) is general information only. It is not medical advice.
          Consult a qualified professional for any health concern.
        </p>
      </section>

      <p className="legal__note">
        This page is itself sample content on a demo site and does not create any legal obligation.
      </p>
    </LegalPage>
  )
}
