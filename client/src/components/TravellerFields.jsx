import { useAuth } from '../context/AuthContext.jsx';

export default function TravellerFields({ travellers, onChange }) {
  const { user } = useAuth();
  const saved = (user.savedTravellers || []).filter(
    (person) => !travellers.some((item) => item.name.toLowerCase() === person.name.toLowerCase())
  );

  const update = (index, key, value) =>
    onChange(travellers.map((item, i) => (i === index ? { ...item, [key]: value } : item)));

  const addSaved = (person) => {
    const filled = travellers.filter((item) => item.name || item.age !== '');
    onChange([...filled, { name: person.name, age: person.age }]);
  };

  return (
    <fieldset className="mb-3">
      <legend className="form-label fs-6">Travellers</legend>
      {travellers.map((person, index) => (
        <div className="row g-2 mb-2" key={index}>
          <div className="col">
            <input className="form-control" placeholder="Full name" aria-label="Traveller name" required minLength={2}
              value={person.name} onChange={(e) => update(index, 'name', e.target.value)} />
          </div>
          <div className="col-3">
            <input className="form-control" type="number" min="0" max="120" placeholder="Age" aria-label="Traveller age" required
              value={person.age} onChange={(e) => update(index, 'age', e.target.value)} />
          </div>
          <div className="col-auto">
            <button type="button" className="btn btn-outline-danger" aria-label="Remove traveller" disabled={travellers.length === 1}
              onClick={() => onChange(travellers.filter((_, i) => i !== index))}>&times;</button>
          </div>
        </div>
      ))}
      <div className="d-flex flex-wrap gap-2">
        <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => onChange([...travellers, { name: '', age: '' }])}>
          Add traveller
        </button>
        {saved.map((person) => (
          <button type="button" key={person._id} className="btn btn-sm btn-light border" onClick={() => addSaved(person)}>
            + {person.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
