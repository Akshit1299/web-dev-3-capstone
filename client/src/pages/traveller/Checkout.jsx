import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useForm from '../../hooks/useForm.js';
import useAction from '../../hooks/useAction.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import Field from '../../components/Field.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import TravellerFields from '../../components/TravellerFields.jsx';
import { api } from '../../services/api.js';
import { formatDate, localDate, money, toInputDate } from '../../services/format.js';

export default function Checkout() {
  const { packageId } = useParams();
  const navigate = useNavigate();
  const request = useFetch(`/packages/${packageId}`);
  const trips = useFetch('/trips?limit=100');
  const { busy, run } = useAction();
  const { values, setValues, bind } = useForm({ startDate: '', tripId: '', requestNote: '', travellers: [{ name: '', age: '' }] });
  const availability = useFetch(values.startDate ? `/packages/${packageId}/availability?startDate=${values.startDate}` : null);

  const handleSubmit = (e) => {
    e.preventDefault();
    run(async () => {
      const data = await api.post('/bookings', { ...values, packageId });
      navigate(`/bookings/${data.booking._id}`);
    }, 'Booking request submitted. Complete the test payment to continue');
  };

  const chooseTrip = (e) => {
    const tripId = e.target.value;
    const trip = trips.data?.trips.find((item) => item._id === tripId);
    setValues((current) => ({
      ...current,
      tripId,
      ...(trip ? { startDate: toInputDate(trip.startDate), travellers: trip.travellers } : {}),
    }));
  };

  return (
    <AsyncContent request={request}>
      {({ package: pack }) => {
        const info = availability.data;
        const tooMany = info?.inWindow && values.travellers.length > info.seats;
        const earliest = [localDate(1), toInputDate(pack.availableFrom)].sort()[1];
        const matching = (trips.data?.trips || []).filter((trip) => trip.destinationId?._id === pack.destinationId?._id);

        return (
          <>
            <PageHeader title="Booking request" />
            <div className="row g-4">
              <div className="col-lg-7">
                <form className="card p-4" onSubmit={handleSubmit}>
                  <Field label="Link to a trip (optional)" as="select" name="tripId" value={values.tripId} onChange={chooseTrip}
                    options={[['', 'No trip'], ...matching.map((trip) => [trip._id, trip.title])]} />
                  <Field label="Travel date" type="date" required min={earliest} max={toInputDate(pack.availableTo)} {...bind('startDate')} />
                  {availability.error && <div className="alert alert-danger py-2">{availability.error}</div>}
                  {info && (
                    <div className={`alert py-2 ${info.inWindow && info.seats ? 'alert-success' : 'alert-warning'}`}>
                      {info.inWindow ? `${info.seats} seat(s) available, returning ${formatDate(info.endDate)}` : 'Not available on this date'}
                    </div>
                  )}
                  <TravellerFields travellers={values.travellers} onChange={(travellers) => setValues((current) => ({ ...current, travellers }))} />
                  <Field label="Special requests" as="textarea" rows="2" maxLength={500} {...bind('requestNote')} />
                  <button className="btn btn-primary" disabled={busy || !info?.inWindow || !info.seats || tooMany}>Submit booking request</button>
                  {tooMany && <div className="text-danger small mt-2">Not enough seats for {values.travellers.length} travellers</div>}
                </form>
              </div>
              <div className="col-lg-5">
                <div className="card p-3">
                  <h3 className="h5">{pack.title}</h3>
                  <p className="text-muted">{pack.destinationId?.name} &middot; {pack.durationDays} day(s)</p>
                  <div className="d-flex justify-content-between"><span>{money(pack.price)} &times; {values.travellers.length}</span><strong>{money(pack.price * values.travellers.length)}</strong></div>
                  <p className="small text-muted mt-3 mb-0">Payment on the next step is a test simulation. No card or bank details are collected.</p>
                </div>
              </div>
            </div>
          </>
        );
      }}
    </AsyncContent>
  );
}
