import { needs } from "@/lib/data";
import Placeholder from "./Placeholder";

export default function Needs() {
  return (
    <section id="besoins" className="section soft">
      <div className="container">
        <h2>Vos besoins ?</h2>
        <p className="lead center">Consultez un médecin, recevez un plan d'accompagnement complet, depuis chez vous.</p>

        {needs.map((n, i) => (
          <div key={n.title} className={`need ${i % 2 ? "reverse" : ""}`}>
            <Placeholder label={n.title} ratio="3 / 2" />
            <div>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
              <div className="chips">
                {n.tags.map((t) => (
                  <a key={t} className="chip" href="#">{t}</a>
                ))}
              </div>
            </div>
          </div>
        ))}

        <div className="center"><a className="btn btn-blue" href="#consulter">Consultez un médecin</a></div>
      </div>
    </section>
  );
}
