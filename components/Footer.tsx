import { contact, footer } from "@/lib/data";

function Col({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>{items.map((i) => <li key={i}><a href="#">{i}</a></li>)}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container banner">
        <p>Plus de 100 000 personnes ont déjà consulté, et vous ?</p>
        <a className="btn btn-yellow" href="#consulter">Consultez un médecin</a>
      </div>
      <div className="container footer-grid">
        <div>
          <div className="logo light">charles</div>
          <h4>Vous avez une question ?</h4>
          <ul>
            <li>{contact.phone}</li>
            <li>{contact.email}</li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
        <Col title="Pathologies" items={footer.pathologies} />
        <Col title="À propos" items={footer.about} />
        <Col title="Blog" items={footer.blog} />
      </div>
      <div className="container legal">
        <a href="#">Politique de confidentialité</a>
        <a href="#">Mentions légales</a>
      </div>
    </footer>
  );
}
