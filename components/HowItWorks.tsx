import { steps } from "@/lib/data";
import Placeholder from "./Placeholder";

export default function HowItWorks() {
  return (
    <section id="comment" className="section">
      <div className="container">
        <h2>Comment ça marche ?</h2>
        <div className="steps">
          {steps.map((s, i) => (
            <article key={s.title} className="step">
              <Placeholder label={`Illustration étape ${i + 1}`} ratio="4 / 5" />
              <h3>{i + 1}. {s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <div className="row-cta">
          <a className="btn btn-outline" href="#comment">Découvrir comment ça marche ?</a>
          <a className="btn btn-blue" href="#consulter">Consulter</a>
        </div>
        <p className="secure">Vos données sont sécurisées et soumises au secret médical</p>
      </div>
    </section>
  );
}
