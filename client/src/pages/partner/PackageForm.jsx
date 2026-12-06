import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useForm from '../../hooks/useForm.js';
import useAction from '../../hooks/useAction.js';
import { useToast } from '../../context/ToastContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import Field from '../../components/Field.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import { api } from '../../services/api.js';
import { PACKAGE_TYPES, localDate, toInputDate } from '../../services/format.js';

export default function PackageForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { busy, run } = useAction();
  const places = useFetch('/destinations?limit=100');
  const existing = useFetch(id ? `/packages/${id}` : null);
  const { values, setValues, bind } = useForm({
    title: '', destinationId: '', type: 'tour', description: '', price: '', durationDays: 1, capacity: 10,
    availableFrom: localDate(), availableTo: localDate(180), inclusions: '', images: '', status: 'active',
  });

  useEffect(() => {
    if (!existing.data) return;
    const pack = existing.data.package;
    setValues({
      title: pack.title,
      destinationId: pack.destinationId?._id || '',
      type: pack.type,
      description: pack.description,
      price: pack.price,
      durationDays: pack.durationDays,
      capacity: pack.capacity,
      availableFrom: toInputDate(pack.availableFrom),
      availableTo: toInputDate(pack.availableTo),
      inclusions: pack.inclusions.join('\n'),
      images: pack.images.join('\n'),
      status: pack.status,
    });
  }, [existing.data]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (values.availableTo < values.availableFrom) return toast.error('Availability end date must be after the start date');
    run(async () => {
      if (id) await api.put(`/packages/${id}`, values);
      else await api.post('/packages', values);
      navigate('/manage/packages');
    }, id ? 'Package updated' : 'Package added');
  };

  const form = (destinations) => (
    <form className="card p-4" onSubmit={handleSubmit}>
      <Field label="Title" required maxLength={100} {...bind('title')} />
      <div className="row">
        <Field className="col-sm-6 mb-3" label="Destination" as="select" required options={[['', 'Select destination'], ...destinations.map((item) => [item._id, item.name])]} {...bind('destinationId')} />
        <Field className="col-sm-6 mb-3" label="Type" as="select" options={PACKAGE_TYPES} {...bind('type')} />
      </div>
      <Field label="Description" as="textarea" rows="3" required {...bind('description')} />
      <div className="row">
        <Field className="col-sm-4 mb-3" label="Price per person (₹)" type="number" min="1" required {...bind('price')} />
        <Field className="col-sm-4 mb-3" label="Duration (days)" type="number" min="1" max="60" required {...bind('durationDays')} />
        <Field className="col-sm-4 mb-3" label="Capacity" type="number" min="1" max="500" required {...bind('capacity')} />
      </div>
      <div className="row">
        <Field className="col-sm-6 mb-3" label="Available from" type="date" required {...bind('availableFrom')} />
        <Field className="col-sm-6 mb-3" label="Available to" type="date" required min={values.availableFrom} {...bind('availableTo')} />
      </div>
      <Field label="Inclusions (one per line)" as="textarea" rows="4" {...bind('inclusions')} />
      <Field label="Image URLs (one per line)" as="textarea" rows="2" placeholder="/images/goa.svg" {...bind('images')} />
      <Field label="Status" as="select" options={[['active', 'Active'], ['inactive', 'Inactive']]} {...bind('status')} />
      <div className="d-flex gap-2">
        <button className="btn btn-primary" disabled={busy}>Save package</button>
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );

  return (
    <div style={{ maxWidth: 760 }}>
      <PageHeader title={id ? 'Edit package' : 'New package'} />
      <AsyncContent request={places}>
        {({ destinations }) => id ? <AsyncContent request={existing}>{() => form(destinations)}</AsyncContent> : form(destinations)}
      </AsyncContent>
    </div>
  );
}
