import useForm from '../hooks/useForm.js';
import useAction from '../hooks/useAction.js';
import { useAuth } from '../context/AuthContext.jsx';
import Field from './Field.jsx';
import { api } from '../services/api.js';
import { CATEGORIES } from '../services/format.js';

export default function ProfileForm() {
  const { user, setUser } = useAuth();
  const { busy, run } = useAction();
  const { values, setValues, bind } = useForm({
    name: user.name,
    phone: user.phone || '',
    city: user.city || '',
    bio: user.bio || '',
    photo: user.photo || '',
    budget: user.preferences?.budget || '',
    food: user.preferences?.food || '',
    interests: user.preferences?.interests || [],
  });

  const toggle = (item) =>
    setValues((current) => ({
      ...current,
      interests: current.interests.includes(item) ? current.interests.filter((value) => value !== item) : [...current.interests, item],
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const { budget, food, interests, ...details } = values;
    const body = user.role === 'traveller' ? { ...details, preferences: { budget, food, interests } } : details;
    run(async () => {
      const data = await api.put('/profile', body);
      setUser(data.user);
    }, 'Profile saved');
  };

  return (
    <form className="card p-3" onSubmit={handleSubmit}>
      <div className="d-flex align-items-center gap-3 mb-3">
        {values.photo && <img src={values.photo} alt="Profile" width="64" height="64" className="rounded-circle" style={{ objectFit: 'cover' }} />}
        <div>
          <strong>{user.email}</strong>
          <div className="small text-muted text-capitalize">{user.role}</div>
        </div>
      </div>
      <Field label="Name" required minLength={2} maxLength={60} {...bind('name')} />
      <div className="row">
        <Field className="col-sm-6 mb-3" label="Phone" type="tel" maxLength={15} {...bind('phone')} />
        <Field className="col-sm-6 mb-3" label="City" {...bind('city')} />
      </div>
      <Field label="Photo URL" {...bind('photo')} />
      <Field label="About" as="textarea" rows="2" maxLength={400} {...bind('bio')} />
      {user.role === 'traveller' && (
        <>
          <div className="row">
            <Field className="col-sm-6 mb-3" label="Budget preference" as="select" options={[['', 'Not set'], ['budget', 'Budget'], ['standard', 'Standard'], ['luxury', 'Luxury']]} {...bind('budget')} />
            <Field className="col-sm-6 mb-3" label="Food preference" {...bind('food')} />
          </div>
          <div className="mb-3">
            <div className="form-label">Interests</div>
            {CATEGORIES.map((item) => (
              <label className="form-check form-check-inline" key={item}>
                <input className="form-check-input" type="checkbox" checked={values.interests.includes(item)} onChange={() => toggle(item)} />
                <span className="form-check-label">{item}</span>
              </label>
            ))}
          </div>
        </>
      )}
      <button className="btn btn-primary align-self-start" disabled={busy}>Save profile</button>
    </form>
  );
}
