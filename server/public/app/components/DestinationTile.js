import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import SmartImage from "./SmartImage.js";
import { imageOf } from "../services/format.js";
function DestinationTile({ destination }) {
  return jsxs(Link, { className: "tile", to: `/destinations/${destination._id}`, children: [
    jsx(SmartImage, { src: imageOf(destination), alt: destination.name }),
    jsx("span", { className: "tile-tag", children: destination.category }),
    jsxs("div", { className: "tile-text", children: [
      jsx("h3", { children: destination.name }),
      jsxs("span", { children: [
        destination.country,
        ", best in ",
        destination.bestSeason
      ] })
    ] })
  ] });
}
export {
  DestinationTile as default
};
