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
      <span aria-hidden="true" className="api-loading-art">
        <img alt="" height="96" src="/media/carga.gif" width="96" />
      </span>
      <span>{message}</span>
    </div>
  );
}
