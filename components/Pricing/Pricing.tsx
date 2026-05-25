import { PRICING } from "@/lib/site";
import "./Pricing.scss";

export function Pricing() {
  return (
    <section id="cennik" className="section pricing">
      <div className="section__inner">
        <header className="section__header">
          <span className="section__eyebrow">Cennik</span>
          <h2 className="section__title">Przejrzyste ceny</h2>
          <p className="section__lead">
            Karnety, pakiety wejść i treningi personalne — szczegóły ustalisz telefonicznie
            z obsługą siłowni.
          </p>
        </header>

        <ul className="pricing__grid">
          {PRICING.map((item, index) => (
            <li
              key={item.name}
              className={`pricing__item${index === 0 ? " pricing__item--featured" : ""}`}
            >
              {index === 0 ? (
                <span className="pricing__badge">Polecane</span>
              ) : null}
              <h3 className="pricing__name">{item.name}</h3>
              <p className="pricing__price">{item.price}</p>
              <p className="pricing__note">{item.note}</p>
            </li>
          ))}
        </ul>

        <p className="pricing__footer">
          Aktualne warunki karnetów (ważność, zasady korzystania) — informacja przy
          zakupie lub telefonicznie.
        </p>
      </div>
    </section>
  );
}
