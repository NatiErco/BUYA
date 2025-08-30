import { useState } from "react";
import "./App.css";

export default function App() {
  const [lang, setLang] = useState(null);

  if (!lang) {
    return (
      <div className="container">
        <img src="/logo.jpeg" alt="Logo BUYA" className="logo" />
        <h1 className="title">El Sonido Del Sabor</h1>
        <div className="buttons">
          <button onClick={() => setLang("es")}>Menú Español </button>
          <button onClick={() => setLang("en")}>Menu English </button>
        </div>
      </div>
    );
  }

  // Aquí elegimos el PDF según el idioma
  const pdfFile = lang === "en" ? "/menu-carta-buya.pdf" : "/menu-carta-buya.pdf";

  return (
    <div className="menu-container">
      <header className="topbar">
        <img src="/logo.jpeg" alt="Logo BUYA" className="logo-small" />
        <button className="link-btn" onClick={() => setLang(null)}>
          ← Cambiar idioma
        </button>
      </header>

      <h2 className="subtitle">{lang === "en" ? "Menu" : "Menú"}</h2>

      <div className="pdf-actions">
        <button onClick={() => window.open(pdfFile, "_blank")}>
          Abrir en nueva pestaña
        </button>
        <a className="download-btn" href={pdfFile} download>
          Descargar PDF
        </a>
      </div>

      <div className="pdf-wrapper">
        <iframe src={pdfFile} title="Menu PDF" className="pdf-frame" />
      </div>
    </div>
  );
}
