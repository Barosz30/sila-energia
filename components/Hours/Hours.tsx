import { OPENING_HOURS } from "@/lib/site";
import "./Hours.scss";

export function Hours() {
  return (
    <section id="godziny" className="section hours">
      <div className="section__inner">
        <header className="section__header">
          <span className="section__eyebrow">Godziny</span>
          <h2 className="section__title">Kiedy jesteśmy otwarci</h2>
          <p className="section__lead">
            W tygodniu długie godziny treningu — w weekend skrócony grafik.
          </p>
        </header>

        <div className="hours__wrap">
          <table className="hours__table">
            <caption className="visually-hidden">Godziny otwarcia siłowni Siła Energia</caption>
            <tbody>
              {OPENING_HOURS.map((row) => (
                <tr
                  key={row.day}
                  className={`hours__row${"closed" in row && row.closed ? " hours__row--closed" : ""}`}
                >
                  <th scope="row" className="hours__day">
                    {row.day}
                  </th>
                  <td className="hours__time">{row.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
