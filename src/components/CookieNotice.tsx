import { useState } from "react";

export default function CookieNotice() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside aria-label="Aviso de cookies" className="cookie-notice" role="region">
      <div className="cookie-notice-copy">
        <strong>Aviso de cookies</strong>
        <p>
          No usamos cookies propias de analítica o publicidad. YouTube y otros servicios externos pueden aplicar sus
          propias tecnologías. <a href="/cookies.html">Consulta la política de cookies.</a>
        </p>
      </div>
      <button onClick={() => setVisible(false)} type="button">Entendido</button>
    </aside>
  );
}
