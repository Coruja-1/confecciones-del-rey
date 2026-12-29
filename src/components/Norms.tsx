import { ArrowUpRight, Eye, Footprints, Info, ShieldCheck, Sun } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { NORMS } from '@/data/content';

const NORM_GROUPS = [
  { id: 'visibilidad', title: 'Alta visibilidad', Icon: Eye },
  { id: 'tela', title: 'Tela y protección UV', Icon: Sun },
  { id: 'calzado', title: 'Calzado de seguridad', Icon: Footprints },
  { id: 'certificacion', title: 'Protección eléctrica y certificación', Icon: ShieldCheck },
] as const;

export function Norms() {
  const groups = NORM_GROUPS.map((group) => ({
    ...group,
    norms: NORMS.filter((norm) => norm.group === group.id),
  }));

  return (
    <section className="section section-paper" id="normas" aria-labelledby="norms-title">
      <div className="wrap">
        <div className="section-head norms-head">
          <h2 className="section-title" id="norms-title">
            <TextAnimate text="Normas de seguridad de nuestros productos" />
          </h2>
          <p className="section-lead">
            <TextAnimate
              text="Estas son las normas y certificaciones que indican las fichas técnicas del catálogo. Elige un producto para ver su ficha."
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>
        </div>

        <div className="norms-grid">
          {groups.map(({ id, title, Icon, norms }) => (
            <article className={`norm-group norm-group--${id}`} key={id}>
              <header className="norm-group-head">
                <span className="norm-group-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <span className="norm-group-count">{norms.length} normas</span>
                </div>
              </header>

              <ul className="norm-items">
                {norms.map((norm) => (
                  <li className="norm-item" key={norm.name}>
                    <div className="norm-item-top">
                      <span className="norm-name">{norm.name}</span>
                      <span className="norm-products">
                        {norm.links.map((link) => (
                          <a
                            className="norm-product"
                            href={link.href}
                            key={link.href + link.label}
                            aria-label={`Ver ficha de ${link.label}`}
                          >
                            {link.label}
                            <ArrowUpRight aria-hidden="true" />
                          </a>
                        ))}
                      </span>
                    </div>
                    <p className="norm-desc">{norm.desc}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="norm-note">
          <Info aria-hidden="true" />
          <span>
            Pide la ficha técnica y los certificados vigentes de cada producto antes de adjudicar o comprar, sobre todo
            si tu licitación exige una norma específica.
          </span>
        </p>
      </div>
    </section>
  );
}
