import { formatNearbyTownsList, SITE } from "@/lib/site";
import "./About.scss";

const HIGHLIGHTS = [
  {
    icon: "1",
    title: "Kameralna atmosfera",
    text: "Niewielka siłownia w Myszyńcu — bez tłoku, z indywidualnym podejściem.",
  },
  {
    icon: "2",
    title: "Świetna lokalizacja",
    text: "Centrum Myszyńca — wygodny dojazd z Kadzidła, Rozóg, Łysych i okolicznych gmin.",
  },
  {
    icon: "3",
    title: "Regeneracja po treningu",
    text: "Zaraz po ćwiczeniach możesz odpocząć przy balii lub saunie na miejscu.",
  },
] as const;

export function About() {
  return (
    <section id="o-nas" className="section about">
      <div className="section__inner">
        <header className="section__header">
          <span className="section__eyebrow">O nas</span>
          <h2 className="section__title">Siłownia z charakterem</h2>
          <p className="section__lead">
            {SITE.tagline} — miejsce, w którym liczy się jakość treningu i komfort.
          </p>
        </header>

        <div className="about__grid">
          <div className="about__content">
            <p className="about__text">
              <strong>{SITE.name}</strong> w centrum Myszyńca to kameralne miejsce do
              treningu siłowego i cardio — jedna z dwóch siłowni w mieście. Łatwy
              dojazd, nowoczesna sala i indywidualne podejście prowadzone przez{" "}
              {SITE.ownerAccusative}.
            </p>
            <p className="about__text">
              Stawiamy na przejrzyste karnety, treningi personalne oraz przyjazną,
              estetyczną przestrzeń. Mieszkasz w miejscowości {formatNearbyTownsList()} lub okolicy?
              Zapraszamy — po treningu możesz też odpocząć przy balii lub saunie.
            </p>
            <div className="about__highlight">
              <p className="about__owner">{SITE.owner}</p>
              <p className="about__text">
                Zapraszamy na trening — zadzwoń i umów pierwszą wizytę. Chętnie
                pomożemy dobrać plan dopasowany do Twoich celów.
              </p>
            </div>
          </div>

          <ul className="about__list">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title} className="about__item">
                <span className="about__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <div className="about__item-text">
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
