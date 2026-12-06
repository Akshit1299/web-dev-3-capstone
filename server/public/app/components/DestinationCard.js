import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import SmartImage from "./SmartImage.js";
import { imageOf } from "../services/format.js";
function DestinationCard({ destination, children }) {
  const { description } = destination;
  return jsxs("div", { className: "card media-card", children: [
    jsxs(Link, { className: "media", to: `/destinations/${destination._id}`, children: [
      jsx(SmartImage, { src: imageOf(destination), alt: destination.name }),
      jsx("span", { className: "badge-corner", children: destination.category })
    ] }),
    jsxs("div", { className: "body", children: [
      jsx("h3", { className: "h5 mb-1", children: destination.name }),
      jsxs("p", { className: "text-muted small mb-2", children: [
        destination.country,
        ", best time ",
        destination.bestSeason
      ] }),
      jsx("p", { className: "small flex-grow-1", children: description.length > 110 ? `${description.slice(0, 110)}...` : description }),
      jsxs("div", { className: "d-flex gap-2", children: [
        jsx(Link, { className: "btn btn-sm btn-primary", to: `/destinations/${destination._id}`, children: "View details" }),
        children
      ] })
    ] })
  ] });
}
export {
  DestinationCard as default
};
