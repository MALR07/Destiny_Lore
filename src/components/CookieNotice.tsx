import { useState } from "react";

const DISMISSAL_KEY = "archivo-viajero.cookie-notice-dismissed";

function wasNoticeDismissed() {
  try {
    return window.localStorage.getItem(DISMISSAL_KEY) === "true";
  } catch (error) {
    console.error("No se pudo leer la preferencia del aviso de cookies.", error);
    return false;
  }
}

export default function CookieNotice() {
  const [visible, setVisible] = useState(() => !wasNoticeDismissed());

  if (!visible) return null;

  function dismissNotice() {
    try {
      window.localStorage.setItem(DISMISSAL_KEY, "true");
    } catch (error) {
      console.error("No se pudo guardar la preferencia del aviso de cookies.", error);
    }
    setVisible(false);
  }

  return (
    <aside aria-label="Aviso de cookies" className="cookie-notice" role="region">
      <div className="cookie-notice-copy">
        <strong>Aviso de cookies</strong>
        <p>
          No usamos cookies propias de analítica o publicidad. YouTube y otros servicios externos pueden aplicar sus
          propias tecnologías. <a href="/cookies.html">Consulta la política de cookies.</a>
        </p>
      </div>
      <button onClick={dismissNotice} type="button">Entendido</button>
    </aside>
  );
}
