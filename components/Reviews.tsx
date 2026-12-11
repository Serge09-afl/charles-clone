import { reviews } from "@/lib/data";

export default function Reviews() {
  return (
    <section className="section soft">
      <div className="container">
        <p className="score">Sur 20 000 avis, la note est de <strong>4,6/5</strong></p>
        <h2>Derniers avis</h2>
        <div className="reviews">
          {reviews.map((r, i) => (
            <figure key={i} className="review">
              <figcaption><b>{r.name}</b> <span>{r.note.toFixed(1).replace(".", ",")}</span></figcaption>
              <blockquote>{r.text}</blockquote>
              <small>{r.date}</small>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
