import useForm from '../hooks/useForm.js';
import Field from './Field.jsx';

const blank = { dayNumber: 1, time: '', title: '', location: '', notes: '' };

export default function ItineraryForm({ days, item, busy, onSave, onCancel }) {
  const { values, setValues, bind } = useForm(item ? { ...blank, ...item } : blank);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { dayNumber, time, title, location, notes } = values;
    const saved = await onSave({ dayNumber: Number(dayNumber), time, title, location, notes });
    if (saved && !item) setValues({ ...blank, dayNumber });
  };

  const options = Array.from({ length: days }, (_, i) => [i + 1, `Day ${i + 1}`]);

  return (
    <form className="card p-3" onSubmit={handleSubmit}>
      <h3 className="h6">{item ? 'Edit activity' : 'Add activity'}</h3>
      <div className="row">
        <Field className="col-6 mb-2" label="Day" as="select" options={options} {...bind('dayNumber')} />
        <Field className="col-6 mb-2" label="Time" type="time" {...bind('time')} />
      </div>
      <Field className="mb-2" label="Activity" required maxLength={100} {...bind('title')} />
      <Field className="mb-2" label="Place" {...bind('location')} />
      <Field label="Notes" as="textarea" rows="2" maxLength={500} {...bind('notes')} />
      <div className="d-flex gap-2">
        <button className="btn btn-primary" disabled={busy}>{item ? 'Update' : 'Add'}</button>
        {item && <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
