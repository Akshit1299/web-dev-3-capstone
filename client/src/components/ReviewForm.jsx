import useForm from '../hooks/useForm.js';
import Field from './Field.jsx';

export default function ReviewForm({ review, busy, onSave, onCancel }) {
  const { values, bind } = useForm({ rating: review?.rating || 5, comment: review?.comment || '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ rating: Number(values.rating), comment: values.comment });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Field label="Rating" as="select" options={[[5, '5 - Excellent'], [4, '4 - Good'], [3, '3 - Average'], [2, '2 - Poor'], [1, '1 - Bad']]} {...bind('rating')} />
      <Field label="Comment" as="textarea" rows="3" required minLength={5} maxLength={600} {...bind('comment')} />
      <div className="d-flex gap-2">
        <button className="btn btn-primary" disabled={busy}>Save review</button>
        {onCancel && <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
