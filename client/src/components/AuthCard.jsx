export default function AuthCard({ title, error, children }) {
  return (
    <div className="auth-wrap">
      <div className="card p-4">
        <h1 className="h4 mb-3">{title}</h1>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        {children}
      </div>
    </div>
  );
}
