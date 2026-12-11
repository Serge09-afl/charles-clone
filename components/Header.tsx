"use client"; // useState : le menu s'ouvre au clic, donc composant côté navigateur

import { useState } from "react";
import { contact, menu } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="topbar">
        <span>Pour toute question vous pouvez joindre notre équipe :</span>
        <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>

      <nav className="nav container">
        <a href="/" className="logo">charles</a>
        <a href="#comment" className="nav-link">Comment ça marche ?</a>
        <a href="#blog" className="nav-link">Blog</a>

        <button className="needs-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          Votre besoin ?
        </button>

        <div className="nav-actions">
          <a className="btn btn-blue" href="#consulter">Consulter</a>
          <a className="nav-link" href="#">Connexion</a>
        </div>
      </nav>

      {open && (
        <div className="mega">
          <div className="container mega-grid">
            {menu.map((cat) => (
              <div key={cat.label}>
                <a className="mega-title" href={cat.href}>{cat.label}</a>
                <ul>
                  {cat.links.map((l) => (
                    <li key={l}><a href="#besoins" onClick={() => setOpen(false)}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
