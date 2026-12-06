import useForm from '../hooks/useForm.js';
import useAction from '../hooks/useAction.js';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';

const blank = { name: '', age: '', relation: '' };

export default function SavedTravellers() {
  const { user, setUser } = useAuth();
  const { busy, run } = useAction();
  const { values, setValues, bind } = useForm(blank);

  const add = (e) => {
    e.preventDefault();
    run(async () => {
      const data = await api.post('/profile/travellers', values);
      setUser(data.user);
      setValues(blank);
    }, 'Traveller saved');
  };

  const remove = (person) => {
    if (!window.confirm(`Remove ${person.name}?`)) return;
    run(async () => {
      const data = await api.delete(`/profile/travellers/${person._id}`);
      setUser(data.user);
    }, 'Traveller removed');
  };

  return (
    <div className="card p-3 mb-4">
      <h3 className="h6">Saved travellers</h3>
      {user.savedTravellers.length === 0 && <p className="small text-muted">No saved travellers yet</p>}
      <ul className="list-group list-group-flush mb-3">
        {user.savedTravellers.map((person) => (
          <li className="list-group-item d-flex justify-content-between px-0" key={person._id}>
            <span>{person.name}, {person.age} {person.relation && <span className="text-muted">({person.relation})</span>}</span>
            <button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={() => remove(person)}>Remove</button>
          </li>
        ))}
      </ul>
      <form className="row g-2" onSubmit={add}>
        <div className="col-12"><input className="form-control" placeholder="Name" aria-label="Name" required minLength={2} {...bind('name')} /></div>
        <div className="col-4"><input className="form-control" type="number" min="0" max="120" placeholder="Age" aria-label="Age" required {...bind('age')} /></div>
        <div className="col-8"><input className="form-control" placeholder="Relation" aria-label="Relation" {...bind('relation')} /></div>
        <div className="col-12"><button className="btn btn-outline-primary" disabled={busy}>Add traveller</button></div>
      </form>
    </div>
  );
}
