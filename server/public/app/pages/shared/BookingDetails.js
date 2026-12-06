import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useAction from "../../hooks/useAction.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import BookingSummary from "../../components/BookingSummary.js";
import ManageBooking from "../../components/ManageBooking.js";
import PaymentPanel from "../../components/PaymentPanel.js";
import ReviewForm from "../../components/ReviewForm.js";
import Stars from "../../components/Stars.js";
import { api } from "../../services/api.js";
import { localDate, toInputDate } from "../../services/format.js";
function BookingDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const request = useFetch(`/bookings/${id}`);
  const { busy, run } = useAction();
  const act = (task, message) => run(async () => {
    await task();
    await request.reload();
  }, message);
  const pay = (values) => run(async () => {
    const { booking } = await api.post(`/bookings/${id}/pay`, values);
    await request.reload();
    if (booking.paymentStatus === "failed") throw new Error("Test payment failed. You can try again");
  }, "Test payment successful");
  const cancel = () => {
    if (window.confirm("Cancel this booking?")) act(() => api.patch(`/bookings/${id}/cancel`), "Booking cancelled");
  };
  const setStatus = (status, note) => {
    if (["rejected", "cancelled"].includes(status) && !window.confirm(`Mark this booking as ${status}?`)) return;
    act(() => api.patch(`/bookings/${id}/status`, { status, note: note || void 0 }), `Booking ${status}`);
  };
  return jsx(AsyncContent, { request, children: ({ booking, review }) => {
    const isTraveller = user.role === "traveller";
    const open = ["pending", "confirmed"].includes(booking.status);
    const canPay = isTraveller && open && booking.paymentStatus !== "paid";
    const canCancel = isTraveller && open && toInputDate(booking.startDate) > localDate();
    return jsxs(Fragment, { children: [
      jsxs(PageHeader, { title: `Booking ${booking.bookingRef}`, children: [
        jsx(Link, { className: "btn btn-outline-secondary", to: "/bookings", children: "Back" }),
        canCancel && jsx("button", { className: "btn btn-outline-danger", disabled: busy, onClick: cancel, children: "Cancel booking" })
      ] }),
      jsxs("div", { className: "row g-4", children: [
        jsx("div", { className: "col-lg-7", children: jsx(BookingSummary, { booking, isTraveller }) }),
        jsxs("div", { className: "col-lg-5", children: [
          canPay && jsx(PaymentPanel, { amount: booking.total, busy, onPay: pay }),
          !isTraveller && open && jsx(ManageBooking, { booking, isAdmin: user.role === "admin", busy, onChange: setStatus }),
          isTraveller && booking.status === "completed" && jsxs("div", { className: "card p-3", children: [
            jsx("h3", { className: "h6", children: "Your review" }),
            review ? jsxs(Fragment, { children: [
              jsx(Stars, { value: review.rating }),
              jsx("p", { children: review.comment }),
              jsx(Link, { to: "/reviews", children: "Edit in My Reviews" })
            ] }) : jsx(ReviewForm, { busy, onSave: (values) => act(() => api.post("/reviews", { ...values, packageId: booking.packageId._id }), "Review submitted") })
          ] })
        ] })
      ] })
    ] });
  } });
}
export {
  BookingDetails as default
};
