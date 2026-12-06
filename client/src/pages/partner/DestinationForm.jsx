import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useForm from '../../hooks/useForm.js';
import useAction from '../../hooks/useAction.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import Field from '../../components/Field.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import { api } from '../../services/api.js';
import { CATEGORIES } from '../../services/format.js';

export default function DestinationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { busy, run } = useAction();
  const existing = useFetch(id ? `/destinations/${id}` : null);
  const { values, setValues, bind } = useForm({ name: '', country: '', category: CATEGORIES[0], bestSeason: '', description: '', images: '' });

  useEffect(() => {
    if (!existing.data) return;
    const { name, country, category, bestSeason, description, images } = existing.data.destination;
    setValues({ name, country, category, bestSeason, description, images: images.join('\n') });
  }, [existing.data]);

  const handleSubmit = (e) => {
    e.preventDefault();
    run(async () => {
      if (id) await api.put(`/destinations/${id}`, values);
      else await api.post('/destinations', values);
      navigate('/manage/destinations');
    }, id ? 'Destination updated' : 'Destination added');
  };

  const form = () => (
    <form className="card p-4" onSubmit={handleSubmit}>
      <div className="row">
        <Field className="col-sm-6 mb-3" label="Name" required maxLength={80} {...bind('name')} />
        <Field className="col-sm-6 mb-3" label="Country" required {...bind('country')} />
        <Field className="col-sm-6 mb-3" label="Category" as="select" options={CATEGORIES} {...bind('category')} />
        <Field className="col-sm-6 mb-3" label="Best time to visit" required {...bind('bestSeason')} />
      </div>
      <Field label="Description" as="textarea" rows="4" required minLength={20} {...bind('description')} />
      <Field label="Image URLs (one per line)" as="textarea" rows="2" placeholder="/images/manali.svg" {...bind('images')} />
      <div className="d-flex gap-2">
        <button className="btn btn-primary" disabled={busy}>Save destination</button>
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );

  return (
    <div style={{ maxWidth: 760 }}>
      <PageHeader title={id ? 'Edit destination' : 'New destination'} />
      {id ? <AsyncContent request={existing}>{form}</AsyncContent> : form()}
    </div>
  );
}
