import { SITE } from "@/lib/site";
import "./Footer.scss";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__brand">{SITE.name}</p>
          <p className="footer__text">
            {SITE.owner} · {SITE.address.full}
          </p>
          <p className="footer__text">© {YEAR} {SITE.name}. Wszelkie prawa zastrzeżone.</p>
        </div>

        <nav className="footer__links" aria-label="Linki w stopce">
          <a className="footer__link" href={`tel:${SITE.phoneHref}`}>
            {SITE.phone}
          </a>
          <a className="footer__link" href={SITE.social.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a className="footer__link" href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </nav>

        <p className="footer__privacy">
          Strona informacyjna siłowni {SITE.name} w Myszyńcu. Korzystamy z Google
          Analytics w celu analizy ruchu (pliki cookie). Kontakt wyłącznie telefoniczny:{" "}
          <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>.
        </p>
      </div>
    </footer>
  );
}
