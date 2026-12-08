interface ApiLoadingProps {
  message: string;
  compact?: boolean;
}

export default function ApiLoading({ message, compact = false }: ApiLoadingProps) {
  return (
    <div
      aria-label={message}
      className={`api-loading${compact ? " api-loading-compact" : ""}`}
      role="status"
    >
      <picture aria-hidden="true" className="api-loading-art">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/media/carga-still.png" />
        <img alt="" height="96" src="/media/carga.optimized.gif" width="96" />
      </picture>
      <span>{message}</span>
    </div>
  );
}
