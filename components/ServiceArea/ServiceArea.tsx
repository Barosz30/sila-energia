import { formatNearbyTownsList, SERVICE_AREA, SITE } from "@/lib/site";
import "./ServiceArea.scss";

export function ServiceArea() {
  const nearbyList = formatNearbyTownsList();

  return (
    <section id="okolice" className="section service-area">
      <div className="section__inner">
        <header className="section__header">
          <span className="section__eyebrow">Dojazd</span>
          <h2 className="section__title">Myszyniec i okolice</h2>
          <p className="section__lead">
            Szukasz siłowni w okolicy? {SITE.name} w centrum Myszyńca to wygodny wybór
            także dla mieszkańców pobliskich miejscowości.
          </p>
        </header>

        <div className="service-area__grid">
          <div className="service-area__content">
            <p className="service-area__text">
              <strong>{SITE.name}</strong> przy {SITE.address.street} w{" "}
              <strong>Myszyńcu</strong> ({SITE.address.region},{" "}
              {SITE.address.voivodeship}) zaprasza na trening nie tylko mieszkańców
              miasta, ale też osób dojeżdżających z{" "}
              <strong>{nearbyList}</strong> i okolicznych gmin.
            </p>
            <p className="service-area__text">
              Jeśli szukasz siłowni blisko Kadzidła, Rozóg lub Łysych — w centrum
              Myszyńca znajdziesz kameralną salę, przejrzysty cennik i treningi
              personalne prowadzone przez {SITE.ownerAccusative}. Wyznacz trasę w mapie poniżej
              lub zadzwoń:{" "}
              <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>.
            </p>
            <p className="service-area__text">
              Frazy, które często wpisują nasi goście: „siłownia Myszyniec”, „siłownia
              Kadzidło”, „fitness Rozogi”, „trening personalny Łyse” — właśnie dlatego
              warto nas odwiedzić w jednym, łatwo dostępnym miejscu.
            </p>

            <div className="service-area__tags" aria-label="Miejscowości w zasięgu">
              {SERVICE_AREA.map((place) => (
                <span
                  key={place.name}
                  className={`service-area__tag${place.role === "primary" ? " service-area__tag--primary" : ""}`}
                >
                  {place.name}
                </span>
              ))}
            </div>

            <div className="service-area__cta">
              <a className="btn btn--primary" href={SITE.maps.directions} target="_blank" rel="noopener noreferrer">
                Wyznacz trasę do siłowni
              </a>
            </div>
          </div>

          <ul className="service-area__list">
            {SERVICE_AREA.map((place) => (
              <li key={place.name} className="service-area__item">
                <p className="service-area__place">{place.name}</p>
                <p className="service-area__note">{place.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
