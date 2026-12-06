export default function EmptyState({ message, children }) {
  return (
    <div className="card text-center p-5">
      <p className="text-muted mb-3">{message}</p>
      <div>{children}</div>
    </div>
  );
}
