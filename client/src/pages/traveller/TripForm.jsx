import { useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useForm from '../../hooks/useForm.js';
import useAction from '../../hooks/useAction.js';
import { useToast } from '../../context/ToastContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import Field from '../../components/Field.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import TravellerFields from '../../components/TravellerFields.jsx';
import { api } from '../../services/api.js';
import { localDate, toInputDate } from '../../services/format.js';

export default function TripForm() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { busy, run } = useAction();
  const places = useFetch('/destinations?limit=100');
  const existing = useFetch(id ? `/trips/${id}` : null);
  const { values, setValues, bind } = useForm({
    title: '', destinationId: params.get('destination') || '', startDate: '', endDate: '', notes: '', travellers: [{ name: '', age: '' }],
  });

  useEffect(() => {
    if (!existing.data) return;
    const { trip } = existing.data;
    setValues({
      title: trip.title,
      destinationId: trip.destinationId?._id || '',
      startDate: toInputDate(trip.startDate),
      endDate: toInputDate(trip.endDate),
      notes: trip.notes,
      travellers: trip.travellers,
    });
  }, [existing.data]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!values.destinationId) return toast.error('Select a destination');
    if (values.endDate < values.startDate) return toast.error('End date must be on or after the start date');
    run(async () => {
      const data = id ? await api.put(`/trips/${id}`, values) : await api.post('/trips', values);
      navigate(`/trips/${data.trip._id}`);
    }, id ? 'Trip updated' : 'Trip created');
  };

  const form = (destinations) => (
    <form className="card p-4" onSubmit={handleSubmit}>
      <Field label="Trip title" required maxLength={100} {...bind('title')} />
      <Field label="Destination" as="select" required options={[['', 'Select destination'], ...destinations.map((item) => [item._id, item.name])]} {...bind('destinationId')} />
      <div className="row">
        <Field className="col-sm-6 mb-3" label="Start date" type="date" required min={id ? undefined : localDate()} {...bind('startDate')} />
        <Field className="col-sm-6 mb-3" label="End date" type="date" required min={values.startDate || localDate()} {...bind('endDate')} />
      </div>
      <TravellerFields travellers={values.travellers} onChange={(travellers) => setValues((current) => ({ ...current, travellers }))} />
      <Field label="Notes" as="textarea" rows="3" maxLength={1000} {...bind('notes')} />
      <div className="d-flex gap-2">
        <button className="btn btn-primary" disabled={busy}>Save trip</button>
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );

  return (
    <div style={{ maxWidth: 680 }}>
      <PageHeader title={id ? 'Edit trip' : 'Trip planner'} />
      <AsyncContent request={places}>
        {({ destinations }) => id ? <AsyncContent request={existing}>{() => form(destinations)}</AsyncContent> : form(destinations)}
      </AsyncContent>
    </div>
  );
}
