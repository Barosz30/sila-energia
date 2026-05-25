import Image from "next/image";
import { SITE } from "@/lib/site";
import "./Hero.scss";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <Image
          className="hero__bg-image"
          src="/images/SilowniaInside.webp"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__logo-wrap">
            <Image
              className="hero__logo"
              src="/images/LogoSilownia.webp"
              alt={`Logo siłowni ${SITE.name}`}
              width={400}
              height={400}
              priority
            />
          </div>
          <p className="hero__eyebrow">Myszyniec · Kadzidło · Rozogi · Łyse</p>
          <h1 id="hero-title" className="hero__title">
            {SITE.name}
          </h1>
          <p className="hero__tagline">{SITE.tagline}</p>
          <p className="hero__text">
            Kameralna sala treningowa prowadzona przez {SITE.ownerAccusative}. Trening siłowy,
            cardio i treningi personalne — w centrum Myszyńca, z wygodnym dojazdem
            z Kadzidła, Rozóg, Łysych i okolic.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={`tel:${SITE.phoneHref}`}>
              Zadzwoń: {SITE.phone}
            </a>
            <a className="btn btn--ghost" href="#cennik">
              Zobacz cennik
            </a>
          </div>
          <div className="hero__badges">
            <div className="hero__badge">
              <strong>Dla okolic</strong>
              Kadzidło, Rozogi, Łyse — krótki dojazd
            </div>
            <div className="hero__badge">
              <strong>Po treningu</strong>
              Relaks przy balii lub saunie
            </div>
          </div>
        </div>

        <aside className="hero__aside" aria-label="Dlaczego my">
          <div className="hero__card">
            <h2 className="hero__card-title">Dlaczego Siła Energia?</h2>
            <ul className="hero__card-list">
              <li>Jedna z dwóch siłowni w Myszyńcu</li>
              <li>Nowoczesna, estetyczna sala treningowa</li>
              <li>Karnety i pakiety wejść — przejrzysty cennik</li>
              <li>Treningi personalne i grupowe</li>
            </ul>
          </div>
        </aside>
      </div>

      <a className="hero__scroll" href="#o-nas">
        Przewiń w dół
      </a>
    </section>
  );
}
