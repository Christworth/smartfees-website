import Link from 'next/link'

export function Closing() {
  return (
    <section className="closing on-cover" aria-labelledby="closing-title">
      <div className="wrap">
        <h2 id="closing-title">Stop chasing deposit slips this term.</h2>
        <p>We set up your school, your classes and your fees, and show your bursar how it works.</p>
        <div className="actions">
          <Link className="button header-cta" href="/for-schools#demo">
            Request a demo
          </Link>
          <Link className="button button-line" href="/contact">
            Ask a question
          </Link>
        </div>
      </div>
    </section>
  )
}
