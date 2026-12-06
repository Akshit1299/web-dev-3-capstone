import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import SmartImage from "./SmartImage.js";
import { PLACEHOLDER } from "../services/format.js";
function Gallery({ images, alt }) {
  const list = images?.length ? images : [PLACEHOLDER];
  const [index, setIndex] = useState(0);
  return jsxs("div", { className: "mb-3", children: [
    jsx(SmartImage, { className: "detail-image", src: list[index] || list[0], alt }),
    list.length > 1 && jsx("div", { className: "d-flex gap-2 mt-2 flex-wrap", children: list.map((src, i) => jsx(SmartImage, { src, alt: `${alt} ${i + 1}`, className: `thumb ${i === index ? "selected" : ""}`, onClick: () => setIndex(i) }, src + i)) })
  ] });
}
export {
  Gallery as default
};
