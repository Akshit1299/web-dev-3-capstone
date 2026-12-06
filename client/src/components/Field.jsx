export default function Field({ label, as = 'input', options, className = 'mb-3', ...props }) {
  const id = props.id || props.name;
  const Tag = as;

  return (
    <div className={className}>
      <label className="form-label" htmlFor={id}>{label}</label>
      {as === 'select' ? (
        <select className="form-select" id={id} {...props}>
          {options.map((option) => {
            const [value, text] = Array.isArray(option) ? option : [option, option];
            return <option key={value} value={value}>{text}</option>;
          })}
        </select>
      ) : (
        <Tag className="form-control" id={id} {...props} />
      )}
    </div>
  );
}
