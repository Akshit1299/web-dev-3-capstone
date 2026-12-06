import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useAction from '../../hooks/useAction.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ReviewForm from '../../components/ReviewForm.jsx';
import Stars from '../../components/Stars.jsx';
import { api } from '../../services/api.js';
import { formatDate } from '../../services/format.js';

export default function Reviews() {
  const { user } = useAuth();
  const request = useFetch('/reviews');
  const { busy, run } = useAction();
  const [editing, setEditing] = useState('');

  const update = (id, values) =>
    run(async () => {
      await api.put(`/reviews/${id}`, values);
      setEditing('');
      await request.reload();
    }, 'Review updated');

  const remove = (id) => {
    if (!window.confirm('Delete this review?')) return;
    run(async () => {
      await api.delete(`/reviews/${id}`);
      await request.reload();
    }, 'Review deleted');
  };

  return (
    <>
      <PageHeader title={user.role === 'traveller' ? 'My reviews' : 'Reviews'} />
      <AsyncContent request={request}>
        {({ reviews }) => reviews.length ? reviews.map((review) => (
          <div className="card p-3 mb-3" key={review._id}>
            <div className="d-flex justify-content-between flex-wrap gap-2">
              <div>
                <Link to={`/packages/${review.packageId?._id}`}>{review.packageId?.title}</Link>
                <div className="small text-muted">{review.userId?.name} &middot; {formatDate(review.createdAt)}</div>
              </div>
              <Stars value={review.rating} />
            </div>
            {editing === review._id ? (
              <div className="mt-3"><ReviewForm review={review} busy={busy} onSave={(values) => update(review._id, values)} onCancel={() => setEditing('')} /></div>
            ) : (
              <>
                <p className="my-2">{review.comment}</p>
                <div className="d-flex gap-2">
                  {user.role === 'traveller' && <button className="btn btn-sm btn-outline-primary" onClick={() => setEditing(review._id)}>Edit</button>}
                  {user.role !== 'partner' && <button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={() => remove(review._id)}>Delete</button>}
                </div>
              </>
            )}
          </div>
        )) : <EmptyState message={user.role === 'traveller' ? 'You can write a review from any completed booking' : 'No reviews yet'} />}
      </AsyncContent>
    </>
  );
}
