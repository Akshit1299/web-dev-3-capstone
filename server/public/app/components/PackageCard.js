import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import SmartImage from "./SmartImage.js";
import Stars from "./Stars.js";
import { imageOf, money } from "../services/format.js";
function PackageCard({ pack }) {
  return jsxs("div", { className: "card media-card", children: [
    jsxs(Link, { className: "media", to: `/packages/${pack._id}`, children: [
      jsx(SmartImage, { src: imageOf(pack), alt: pack.title }),
      jsx("span", { className: "badge-corner", children: pack.type })
    ] }),
    jsxs("div", { className: "body", children: [
      jsx("h3", { className: "h5 mb-1", children: pack.title }),
      jsxs("p", { className: "text-muted small mb-1", children: [
        pack.destinationId?.name && `${pack.destinationId.name}, `,
        pack.durationDays,
        " ",
        pack.durationDays === 1 ? "day" : "days"
      ] }),
      jsx("div", { className: "mb-3 flex-grow-1", children: jsx(Stars, { value: pack.ratingAverage, count: pack.ratingCount }) }),
      jsxs("div", { className: "d-flex justify-content-between align-items-center", children: [
        jsxs("div", { children: [
          jsx("span", { className: "price", children: money(pack.price) }),
          " ",
          jsx("span", { className: "small text-muted", children: "per person" })
        ] }),
        jsx(Link, { className: "btn btn-sm btn-primary", to: `/packages/${pack._id}`, children: "View" })
      ] })
    ] })
  ] });
}
export {
  PackageCard as default
};
