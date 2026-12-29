import { NumberTicker } from '@/components/magic/NumberTicker';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { AREAS, STEPS } from '@/data/content';
import { allProducts } from '@/data/catalog';

export function KitDefinition() {
  return (
    <section className="section section-paper" aria-labelledby="kit-def-title">
      <div className="wrap kit-grid">
        <div>
          <h2 className="section-title" id="kit-def-title">
            <TextAnimate text="Qué es un kit corporativo" />
          </h2>
          <p className="kit-statement">
            <TextAnimate
              text="Es el uniforme completo de un colaborador, armado según su cargo y su talla, con el logo de tu empresa, y entregado en una caja individual."
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>
          <p className="kit-body">
            En vez de comprar prendas sueltas y repartirlas desde la bodega, recibes cajas cerradas. Cada una trae lo
            que ese cargo necesita para trabajar con seguridad y con la imagen de la empresa.
          </p>
          <div className="mini-stats" aria-label="Cifras del catálogo">
            <div className="mini-stat">
              <strong>
                <NumberTicker value={allProducts.length} />
              </strong>
              <span>productos en catálogo</span>
            </div>
            <div className="mini-stat">
              <strong>
                <NumberTicker value={AREAS.length} />
              </strong>
              <span>kits de referencia</span>
            </div>
            <div className="mini-stat">
              <strong>34–47</strong>
              <span>tallas de calzado EU</span>
            </div>
          </div>
        </div>

        <ol className="steps">
          {STEPS.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step-num" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <span className="step-title">{step.title}</span>
                <p className="step-desc">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
