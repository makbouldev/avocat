import { testimonials } from '../content'

export default function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section className="testimonial-section" id="temoignages" tabIndex={-1} aria-labelledby="testimonial-title">
      <div className="shell">
        <h2 id="testimonial-title">Témoignages</h2>
        <div className="testimonial-grid">
          {testimonials.map(({ quote, attribution }, index) => (
            <figure className="testimonial" key={index}>
              <blockquote><p>{quote}</p></blockquote>
              {attribution && <figcaption>{attribution}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
