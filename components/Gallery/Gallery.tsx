import Image from "next/image";
import "./Gallery.scss";

const GALLERY_IMAGES = [
  {
    src: "/images/SilowniaInside.jpg",
    alt: "Nowoczesna sala treningowa siłowni Siła Energia w Myszyńcu — strefa cardio i maszyn",
    caption: "Przestronna sala cardio i siłowej",
  },
  {
    src: `/images/${encodeURIComponent("ławka.jpg")}`,
    alt: "Strefa wolnych ciężarów i ławki treningowej w siłowni Siła Energia Myszyniec",
    caption: "Strefa wolnych ciężarów",
  },
] as const;

export function Gallery() {
  return (
    <section id="sala" className="section gallery">
      <div className="section__inner">
        <header className="section__header">
          <span className="section__eyebrow">Sala</span>
          <h2 className="section__title">Zobacz wnętrze</h2>
          <p className="section__lead">
            Estetyczna, nowoczesna przestrzeń — drewno, industrialny charakter i
            sprzęt do treningu siłowego oraz cardio.
          </p>
        </header>

        <div className="gallery__grid">
          {GALLERY_IMAGES.map((image) => (
            <figure key={image.src} className="gallery__item">
              <Image
                className="gallery__image"
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 40rem) 100vw, 50vw"
              />
              <figcaption className="gallery__caption">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
