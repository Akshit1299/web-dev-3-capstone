import { jsx, jsxs } from "react/jsx-runtime";
import { Link, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import Gallery from "../../components/Gallery.js";
import Stars from "../../components/Stars.js";
import StatusBadge from "../../components/StatusBadge.js";
import { formatDate, money } from "../../services/format.js";
function PackageDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const request = useFetch(`/packages/${id}`);
  return jsx("div", { className: "container py-4", children: jsx(AsyncContent, { request, children: ({ package: pack, reviews }) => jsxs("div", { className: "row g-4", children: [
    jsxs("div", { className: "col-lg-8", children: [
      jsx(Gallery, { images: pack.images, alt: pack.title }),
      jsx("h1", { className: "h3 mb-1", children: pack.title }),
      jsxs("p", { className: "text-muted mb-1", children: [
        jsx(Link, { to: `/destinations/${pack.destinationId?._id}`, children: pack.destinationId?.name }),
        ", ",
        pack.destinationId?.country,
        " \xB7 by ",
        pack.providerId?.name
      ] }),
      jsx(Stars, { value: pack.ratingAverage, count: pack.ratingCount }),
      jsx("p", { className: "mt-3", children: pack.description }),
      jsx("h2", { className: "h5", children: "Inclusions" }),
      pack.inclusions.length ? jsx("ul", { children: pack.inclusions.map((item, i) => jsx("li", { children: item }, i)) }) : jsx("p", { className: "text-muted", children: "Not specified" }),
      jsx("h2", { className: "h5 mt-4", children: "Reviews" }),
      reviews.length === 0 && jsx("p", { className: "text-muted", children: "No reviews yet" }),
      reviews.map((review) => jsxs("div", { className: "card p-3 mb-2", children: [
        jsxs("div", { className: "d-flex justify-content-between", children: [
          jsx("strong", { children: review.userId?.name }),
          jsx(Stars, { value: review.rating })
        ] }),
        jsx("p", { className: "mb-0", children: review.comment })
      ] }, review._id))
    ] }),
    jsx("div", { className: "col-lg-4", children: jsxs("div", { className: "card p-3", children: [
      jsx("div", { className: "h4 mb-0", children: money(pack.price) }),
      jsx("div", { className: "text-muted small mb-3", children: "per person" }),
      jsxs("dl", { className: "row small mb-3 fact-list", children: [
        jsx("dt", { className: "col-5", children: "Type" }),
        jsx("dd", { className: "col-7 text-capitalize", children: pack.type }),
        jsx("dt", { className: "col-5", children: "Duration" }),
        jsxs("dd", { className: "col-7", children: [
          pack.durationDays,
          " day(s)"
        ] }),
        jsx("dt", { className: "col-5", children: "Capacity" }),
        jsxs("dd", { className: "col-7", children: [
          pack.capacity,
          " people"
        ] }),
        jsx("dt", { className: "col-5", children: "Available" }),
        jsxs("dd", { className: "col-7", children: [
          formatDate(pack.availableFrom),
          " to ",
          formatDate(pack.availableTo)
        ] })
      ] }),
      pack.status !== "active" && jsx("div", { className: "mb-2", children: jsx(StatusBadge, { value: pack.status }) }),
      pack.status === "active" && user?.role === "traveller" && jsx(Link, { className: "btn btn-primary", to: `/book/${pack._id}`, children: "Book now" }),
      !user && jsx(Link, { className: "btn btn-primary", to: "/login", state: { from: `/book/${pack._id}` }, children: "Log in to book" }),
      user && user.role !== "traveller" && jsx("p", { className: "small text-muted mb-0", children: "Only traveller accounts can book." })
    ] }) })
  ] }) }) });
}
export {
  PackageDetails as default
};
