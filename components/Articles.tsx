import { articles } from "@/lib/data";
import Placeholder from "./Placeholder";

export default function Articles() {
  return (
    <section id="blog" className="section">
      <div className="container">
        <h2>Nos derniers articles médicaux</h2>
        <div className="articles">
          {articles.map((a) => (
            <article key={a.title} className="article">
              <Placeholder label="Article" ratio="16 / 9" />
              <h3><a href="#">{a.title}</a></h3>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
