import { Link, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useAction from '../../hooks/useAction.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import BookingSummary from '../../components/BookingSummary.jsx';
import ManageBooking from '../../components/ManageBooking.jsx';
import PaymentPanel from '../../components/PaymentPanel.jsx';
import ReviewForm from '../../components/ReviewForm.jsx';
import Stars from '../../components/Stars.jsx';
import { api } from '../../services/api.js';
import { localDate, toInputDate } from '../../services/format.js';

export default function BookingDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const request = useFetch(`/bookings/${id}`);
  const { busy, run } = useAction();

  const act = (task, message) =>
    run(async () => {
      await task();
      await request.reload();
    }, message);

  const pay = (values) =>
    run(async () => {
      const { booking } = await api.post(`/bookings/${id}/pay`, values);
      await request.reload();
      if (booking.paymentStatus === 'failed') throw new Error('Test payment failed. You can try again');
    }, 'Test payment successful');

  const cancel = () => {
    if (window.confirm('Cancel this booking?')) act(() => api.patch(`/bookings/${id}/cancel`), 'Booking cancelled');
  };

  const setStatus = (status, note) => {
    if (['rejected', 'cancelled'].includes(status) && !window.confirm(`Mark this booking as ${status}?`)) return;
    act(() => api.patch(`/bookings/${id}/status`, { status, note: note || undefined }), `Booking ${status}`);
  };

  return (
    <AsyncContent request={request}>
      {({ booking, review }) => {
        const isTraveller = user.role === 'traveller';
        const open = ['pending', 'confirmed'].includes(booking.status);
        const canPay = isTraveller && open && booking.paymentStatus !== 'paid';
        const canCancel = isTraveller && open && toInputDate(booking.startDate) > localDate();

        return (
          <>
            <PageHeader title={`Booking ${booking.bookingRef}`}>
              <Link className="btn btn-outline-secondary" to="/bookings">Back</Link>
              {canCancel && <button className="btn btn-outline-danger" disabled={busy} onClick={cancel}>Cancel booking</button>}
            </PageHeader>
            <div className="row g-4">
              <div className="col-lg-7">
                <BookingSummary booking={booking} isTraveller={isTraveller} />
              </div>
              <div className="col-lg-5">
                {canPay && <PaymentPanel amount={booking.total} busy={busy} onPay={pay} />}
                {!isTraveller && open && <ManageBooking booking={booking} isAdmin={user.role === 'admin'} busy={busy} onChange={setStatus} />}
                {isTraveller && booking.status === 'completed' && (
                  <div className="card p-3">
                    <h3 className="h6">Your review</h3>
                    {review ? (
                      <>
                        <Stars value={review.rating} />
                        <p>{review.comment}</p>
                        <Link to="/reviews">Edit in My Reviews</Link>
                      </>
                    ) : (
                      <ReviewForm busy={busy} onSave={(values) => act(() => api.post('/reviews', { ...values, packageId: booking.packageId._id }), 'Review submitted')} />
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
        );
      }}
    </AsyncContent>
  );
}
