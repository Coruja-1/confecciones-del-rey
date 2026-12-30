import { ArrowUpRight, Eye, Footprints, Info, ShieldCheck, Sun } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { useI18n } from '@/lib/i18n';

const NORM_GROUPS = [
  { id: 'visibilidad', Icon: Eye },
  { id: 'tela', Icon: Sun },
  { id: 'calzado', Icon: Footprints },
  { id: 'certificacion', Icon: ShieldCheck },
] as const;

export function Norms() {
  const { t } = useI18n();
  const copy = t.norms;
  const groups = NORM_GROUPS.map((group) => ({
    ...group,
    title: copy.groups[group.id] ?? group.id,
    norms: copy.items.filter((norm) => norm.group === group.id),
  }));

  return (
    <section className="section section-paper" id="normas" aria-labelledby="norms-title">
      <div className="wrap">
        <div className="section-head norms-head">
          <h2 className="section-title" id="norms-title">
            <TextAnimate key={copy.title} text={copy.title} />
          </h2>
          <p className="section-lead">
            <TextAnimate
              key={copy.lead}
              text={copy.lead}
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
                  <span className="norm-group-count">{copy.count(norms.length)}</span>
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
                            aria-label={copy.linkAria(link.label)}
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
          <span>{copy.note}</span>
        </p>
      </div>
    </section>
  );
}
