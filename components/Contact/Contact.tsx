import { SITE } from "@/lib/site";
import "./Contact.scss";

export function Contact() {
  return (
    <section id="kontakt" className="section contact">
      <div className="section__inner">
        <header className="section__header">
          <span className="section__eyebrow">Kontakt</span>
          <h2 className="section__title">Odwiedź nas w Myszyńcu</h2>
          <p className="section__lead">
            {SITE.address.full} — łatwy dojazd z Kadzidła, Rozóg, Łysych i okolic.
            Zadzwoń, sprawdź godziny lub wyznacz trasę.
          </p>
        </header>

        <div className="contact__grid">
          <div className="contact__card">
            <ul className="contact__list">
              <li>
                <span className="contact__label">Adres</span>
                <address className="contact__value">
                  {SITE.address.full}
                </address>
              </li>
              <li>
                <span className="contact__label">Telefon</span>
                <a
                  className="contact__value contact__value--link"
                  href={`tel:${SITE.phoneHref}`}
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <span className="contact__label">Prowadząca</span>
                <span className="contact__value">{SITE.owner}</span>
              </li>
            </ul>

            <div className="contact__actions">
              <a
                className="btn btn--primary"
                href={SITE.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
              >
                Wyznacz trasę
              </a>
              <a className="btn btn--ghost" href={SITE.maps.place} target="_blank" rel="noopener noreferrer">
                Otwórz w Maps
              </a>
            </div>

            <div className="contact__social">
              <a
                className="contact__social-link"
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
              <a
                className="contact__social-link"
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="contact__map">
            <iframe
              className="contact__map-frame"
              title={`Mapa dojazdu — ${SITE.name}, ${SITE.address.full}`}
              src={SITE.maps.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
