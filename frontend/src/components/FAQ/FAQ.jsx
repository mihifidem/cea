import { faqData } from "./faqData";

export default function FAQ() {
  return (
    <section id="faq" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Preguntas Frecuentes</h2>
          <p className="text-muted">Todo lo que necesitas saber sobre Cuidar el Alma</p>
        </div>


        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="accordion" id="faqAccordion">
              {faqData.map((item, index) => (
                <div className="accordion-item" key={item.id}>
                  <h2 className="accordion-header" id={`heading-${item.id}`}>
                    <button
                      className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={item.target}
                      aria-expanded={index === 0 ? 'true' : 'false'}
                      aria-controls={item.id}
                    >
                      {item.question}
                    </button>
                  </h2>
                  
                  <div
                    id={item.id}
                    className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                    aria-labelledby={`heading-${item.id}`}
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body text-secondary">
                      {item.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
