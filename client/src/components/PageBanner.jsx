export default function PageBanner({ title, text }) {
  return (
    <div className="page-banner">
      <div className="container">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}
