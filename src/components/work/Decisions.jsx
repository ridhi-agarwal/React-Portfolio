import Fill from '../Fill'

// What was chosen, what it cost and what else was possible.
function Decisions({ decisions }) {
  return (
    <section data-section="decisions" aria-labelledby="decisions" className="mt-section">
      <h2 id="decisions">Decisions</h2>
      <div className="mt-8 grid gap-14">
        {decisions.map(({ title, chosen, tradeoff, alternatives }) => (
          <article key={title}>
            <h3><Fill>{title}</Fill></h3>
            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              <div className="callout callout-decision">
                <h4 className="label callout-tag">What I chose</h4>
                <p className="mt-2"><Fill>{chosen}</Fill></p>
              </div>
              <div className="callout callout-tradeoff">
                <h4 className="label callout-tag">Trade-off</h4>
                <p className="mt-2"><Fill>{tradeoff}</Fill></p>
              </div>
              <div className="callout callout-alternatives">
                <h4 className="label callout-tag">Also considered</h4>
                <ul role="list" className="mt-2 grid gap-2">
                  {alternatives.map((text) => <li key={text}><Fill>{text}</Fill></li>)}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Decisions
