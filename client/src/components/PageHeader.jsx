export default function PageHeader({ title, children }) {
  return (
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <h2 className="h4 mb-0">{title}</h2>
      <div className="d-flex gap-2">{children}</div>
    </div>
  );
}
