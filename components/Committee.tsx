import { committee } from "@/lib/data";
import Placeholder from "./Placeholder";

export default function Committee() {
  return (
    <section className="section">
      <div className="container">
        <h2>Le Comité Scientifique</h2>
        <p className="lead center">Une équipe experte pour garantir les bonnes pratiques</p>
        <div className="committee">
          {committee.map((d, i) => (
            <article key={i} className="doctor">
              <Placeholder label="Photo" ratio="1 / 1" />
              <h3>{d.name}</h3>
              <p>{d.role}</p>
            </article>
          ))}
        </div>
        <div className="center"><a className="btn btn-blue" href="#consulter">Consultez un médecin</a></div>
      </div>
    </section>
  );
}
