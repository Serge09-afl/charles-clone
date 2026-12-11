import { quickLinks } from "@/lib/data";
import Placeholder from "./Placeholder";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <h1>Prenez soin de votre santé</h1>
          <p className="lead">Solutions complètes, efficaces et personnalisées pour votre santé au quotidien.</p>

          <div className="chips">
            {quickLinks.map((q) => (
              <a key={q} href="#besoins" className="chip">{q}</a>
            ))}
          </div>

          <div className="hero-cta">
            <a id="consulter" className="btn btn-blue" href="#">Consultez un médecin</a>
            <span className="trust">Excellent · 4,8 sur 5 · Trustpilot</span>
          </div>
        </div>
        <Placeholder label="Image d'accueil" ratio="1 / 1" />
      </div>

      <div className="container pillars">
        <div>Généralistes et spécialistes français</div>
        <div>Diagnostics complets</div>
        <div>Accompagnement de bout en bout</div>
      </div>

      <div className="container press">
        <span>Ils parlent de nous</span>
        <b>France Inter</b><b>Le Monde</b><b>GQ</b><b>France Info</b>
      </div>
    </section>
  );
}
