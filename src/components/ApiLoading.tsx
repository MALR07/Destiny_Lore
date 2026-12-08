import { useEffect, useState } from "react";

interface ApiLoadingProps {
  message: string;
  compact?: boolean;
  fullscreen?: boolean;
  fadingOut?: boolean;
}

const LOADING_FACTS = [
  "El Cosmódromo fue el punto de partida de las naves coloniales durante la Edad de Oro.",
  "Europa, luna helada de Júpiter y hogar de los Exos, oculta instalaciones de BrayTech.",
  "El Ishtar Sink de Venus conserva las ruinas de una colonia humana de la Edad de Oro.",
];

export default function ApiLoading({
  message,
  compact = false,
  fullscreen = false,
  fadingOut = false,
}: ApiLoadingProps) {
  const [factIndex, setFactIndex] = useState(0);

  useEffect(() => {
    if (!fullscreen) return;
    const interval = window.setInterval(() => {
      setFactIndex((current) => (current + 1) % LOADING_FACTS.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, [fullscreen]);

  return (
    <div
      aria-label={fullscreen ? undefined : message}
      className={`api-loading${compact ? " api-loading-compact" : ""}${fullscreen ? " api-loading-fullscreen" : ""}${fadingOut ? " api-loading-fullscreen-exiting" : ""}`}
      role="status"
    >
      <picture aria-hidden="true" className="api-loading-art">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/media/carga-still.png" />
        <img alt="" height="96" src="/media/carga.gif" width="96" />
      </picture>
      {fullscreen ? (
        <span className="api-loading-trivia">
          <strong>¿Sabías que…?</strong>
          <span>{LOADING_FACTS[factIndex]}</span>
        </span>
      ) : (
        <span>{message}</span>
      )}
    </div>
  );
}
